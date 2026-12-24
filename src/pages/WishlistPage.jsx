import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import ProductStatus from '../components/ProductStatus'
import SubscriptionForm from '../components/SubscriptionForm'
import { useShop } from '../context/shop'
import { useProducts } from '../hooks/useProducts'

const WishlistPage = () => {
  const { status, products } = useProducts()
  const { wishlist } = useShop()

  if (status !== 'ready') return <ProductStatus status={status} />

  const wishlistProducts = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="font-monospace">
      <main className="container py-5">
        <h1 className="fs-2 text-center mb-4">我的收藏清單</h1>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-5">
            <p className="fs-3">目前沒有收藏的商品</p>
            <Link to="/product" className="btn btn-outline-dark rounded-pill px-4">看看商品</Link>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {wishlistProducts.map((product) => (
              <div key={product.id} className="col mb-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </main>
      <SubscriptionForm />
      <Footer />
    </div>
  )
}

export default WishlistPage
