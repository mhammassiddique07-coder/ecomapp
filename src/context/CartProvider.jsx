import { useEffect, useState } from 'react'
import { CartContext } from './useCart.jsx'

const CART_STORAGE_KEY = 'hs-collection-cart'

function readCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!storedCart) return []

    const parsedCart = JSON.parse(storedCart)
    if (!Array.isArray(parsedCart)) {
      throw new Error('Stored cart data must be an array.')
    }

    return parsedCart.filter(
      (item) =>
        item &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        Number.isFinite(Number(item.price)) &&
        Number(item.price) >= 0 &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
    )
  } catch (error) {
    console.error('Unable to read the saved shopping cart:', error)
    return []
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Unable to save the shopping cart:', error)
    }
  }, [items])

  const addToCart = (product, quantity = 1, source = 'local') => {
    const id = product?.id
    const name = product?.name
    const price = Number(
      product?.price ?? product?.sale_price ?? product?.regular_price
    )
    const amount = Number(quantity)

    if (
      id == null ||
      !name ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(amount) ||
      amount < 1
    ) {
      console.error('Unable to add an invalid product to the shopping cart.', product)
      setNotice('This product could not be added to your cart.')
      return
    }

    const key = `${source}:${id}`
    const image = product.image ?? product.images?.[0]?.path ?? ''

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.key === key)
      if (existingItem) {
        return currentItems.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
      }

      return [
        ...currentItems,
        { key, id: String(id), name, price, image, quantity: amount },
      ]
    })
    setNotice(`${name} added to your cart.`)
  }

  const updateQuantity = (key, quantity) => {
    const nextQuantity = Number(quantity)
    if (!Number.isInteger(nextQuantity) || nextQuantity < 1) return

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key ? { ...item, quantity: nextQuantity } : item
      )
    )
  }

  const removeFromCart = (key) => {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key))
  }

  const clearCart = () => setItems([])

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        notice,
        setNotice,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
