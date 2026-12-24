import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import ProductStatus from '../components/ProductStatus'
import { useProducts } from '../hooks/useProducts'

const PRODUCTS_PER_PAGE = 12

const ProductPage = () => {
  const { status, products } = useProducts()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState(null)

  if (status !== 'ready') return <ProductStatus status={status} />

  const categories = [...new Set(products.map((product) => product.category))]
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  )

  const selectCategory = (category) => {
    setSelectedCategory(category === selectedCategory ? null : category)
    setCurrentPage(1)
  }

  const selectPage = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  return (
    <main className="font-monospace">
      <h1 className="visually-hidden">商品</h1>

      {/* Category Navigation */}
      <div className="bg-brown">
        <div className="container py-3">
          <div className="nav nav-pills" role="group" aria-label="商品分類">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                className={`nav-link border-0 text-white me-3 ${
                  selectedCategory === category ? 'active bg-gold' : ''
                }`}
                onClick={() => selectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="container py-5">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {currentProducts.map((product) => (
            <div key={product.id} className="col mb-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="container pb-5">
          <nav aria-label="Page navigation">
            <ul className="pagination justify-content-center">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="page-link"
                    aria-current={currentPage === page ? 'page' : undefined}
                    onClick={() => selectPage(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </main>
  )
}

export default ProductPage
