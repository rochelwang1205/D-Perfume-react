import { useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://ec-course-api.hexschool.io/v2/api/hex-project/products/all'

/** 取得所有商品。status 是 loading、ready 或 error。 */
export function useProducts() {
  const [state, setState] = useState({ status: 'loading', products: [] })

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        const data = await response.json()
        if (!data.success) throw new Error(data.message ?? `HTTP ${response.status}`)
        setState({ status: 'ready', products: data.products })
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Error fetching products:', error)
        setState({ status: 'error', products: [] })
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return state
}
