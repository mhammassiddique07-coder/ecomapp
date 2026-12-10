import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import CartDrawer from './CartDrawer.jsx'
import CartProvider from '../../context/CartProvider.jsx'
import { useCart } from '../../context/useCart.jsx'

export default function RootLayout() {
  return (
    <CartProvider>
      <LayoutContent />
    </CartProvider>
  )
}

function LayoutContent() {
  const { notice, setNotice } = useCart()

  useEffect(() => {
    if (!notice) return undefined

    const timeout = window.setTimeout(() => setNotice(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [notice, setNotice])

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <CartDrawer />
      {notice && (
        <p
          role="status"
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#17342d] px-5 py-3 text-center text-sm font-medium text-white shadow-lg"
        >
          {notice}
        </p>
      )}
    </div>
  )
}
