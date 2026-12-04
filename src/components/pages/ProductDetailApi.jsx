import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

const PRODUCTS_URL =
  'https://www.iamtiksha.com/apis/store/public/api/v1/products?'

export default function ProductDetailApi() {
  const { pid } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const getProduct = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await axios.get(PRODUCTS_URL)
        const products = response.data.data

        if (!Array.isArray(products)) {
          throw new Error('The products API returned an invalid response.')
        }

        const matchingProduct = products.find(
          (item) => String(item.id) === pid
        )

        if (active) {
          setProduct(matchingProduct ?? null)
        }
      } catch (requestError) {
        console.error('Failed to load product details:', requestError)
        if (active) {
          setError('Product details could not be loaded. Please try again later.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    getProduct()

    return () => {
      active = false
    }
  }, [pid])

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center text-gray-600">
        Loading product...
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className={error ? 'text-red-600' : 'text-gray-600'} role={error ? 'alert' : undefined}>
          {error || 'Product not found.'}
        </p>
        <Link
          to="/product-api"
          className="mt-6 inline-flex rounded-lg bg-amber-400 px-5 py-3 font-semibold text-gray-950 transition hover:bg-amber-500"
        >
          Back to products
        </Link>
      </main>
    )
  }

  const image = product.images?.[0]?.path
  const price = product.sale_price ?? product.regular_price

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/product-api"
        className="text-sm font-semibold text-amber-700 hover:text-amber-800"
      >
        &larr; Back to products
      </Link>

      <section className="mt-6 grid gap-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200 sm:p-8 md:grid-cols-2">
        {image ? (
          <img
            src={image}
            alt={product.name ?? 'Product'}
            className="h-80 w-full rounded-xl bg-gray-50 object-contain sm:h-[28rem]"
          />
        ) : (
          <div
            role="img"
            aria-label="No product image available"
            className="flex h-80 items-center justify-center rounded-xl bg-gray-100 text-gray-500 sm:h-[28rem]"
          >
            No image available
          </div>
        )}

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Product details
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-5 leading-7 text-gray-600">
            {product.description || 'No description available.'}
          </p>
          <p className="mt-6 text-2xl font-bold text-gray-900">
            {price != null ? `Rs. ${price}` : 'Price unavailable'}
          </p>
        </div>
      </section>
    </main>
  )
}
