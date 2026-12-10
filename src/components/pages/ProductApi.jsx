
import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../products/ProductCard.jsx'
import { allProducts } from '../../data/products/index.jsx'

const PRODUCTS_URL =
  'https://www.iamtiksha.com/apis/store/public/api/v1/products?'

export default function ProductApi() {
  const [apiProducts, setApiProducts] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [apiNotice, setApiNotice] = useState('')

  useEffect(() => {
    let active = true

    const loadProducts = async () => {
      try {
        const response = await axios.get(PRODUCTS_URL)
        const productData = response.data.data

        if (!Array.isArray(productData)) {
          throw new Error('The products API returned an invalid response.')
        }

        if (active && productData.length > 0) {
          setApiProducts(productData)
        } else if (active) {
          setApiNotice('The API returned no products. Showing the local collection.')
        }
      } catch (requestError) {
        console.error('Failed to load API products:', requestError)
        if (active) {
          setApiNotice(
            'API products could not be loaded. Showing the local collection.'
          )
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    loadProducts()

    return () => {
      active = false
    }
  }, [])

  const usingApiProducts = apiProducts !== null
  const products = usingApiProducts ? apiProducts : allProducts

  return (
    <main className="bg-[#fffdf9] py-10">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-2xl bg-[#f4efe5] px-6 py-8 sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a47b3d]">
            HS Collection
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#17342d] sm:text-4xl">
            API Products
          </h1>
        </header>

        {isLoading && (
          <p className="mb-5 text-sm text-slate-600" role="status">
            Loading API products. Showing the local collection meanwhile.
          </p>
        )}
        {apiNotice && (
          <p
            className="mb-5 rounded-lg bg-[#f4efe5] px-4 py-3 text-sm text-[#17342d]"
            role="status"
          >
            {apiNotice}
          </p>
        )}

        {products.length > 0 ? (
          <article className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                source={usingApiProducts ? 'api' : 'local'}
              />
            ))}
          </article>
        ) : (
          <p className="rounded-xl border border-[#e9e3d8] bg-white p-6 text-center text-slate-600">
            No products are available right now.
          </p>
        )}
      </section>
    </main>
  )
}
