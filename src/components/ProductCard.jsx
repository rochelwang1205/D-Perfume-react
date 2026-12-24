import { Heart, ShoppingCart } from 'lucide-react'
import { useShop } from '../context/shop'

const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist, changeQuantity } = useShop()
  const isSaved = wishlist.includes(product.id)
  const isAvailable = Boolean(product.is_enabled)
  const isDiscounted = product.origin_price > product.price

  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="ratio ratio-1x1">
        <img
          src={product.image}
          className="card-img-top object-fit-cover"
          alt={product.title}
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <h2 className="card-title fw-bold fs-4">{product.title}</h2>
        <p className="card-text mb-2">{product.category}</p>
        <p className="card-text mb-2">{product.unit}</p>
        <div className="d-flex fs-5">
          <p className="card-text mb-3 me-3">${product.price}</p>
          {isDiscounted && (
            <p className="card-text text-muted text-decoration-line-through mb-1">
              ${product.origin_price}
            </p>
          )}
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="p-0 bg-transparent border-0"
            aria-label={`收藏 ${product.title}`}
            aria-pressed={isSaved}
            disabled={!isAvailable && !isSaved}
            onClick={() => toggleWishlist(product.id)}
          >
            <Heart
              size={24}
              fill={isSaved ? '#795548' : 'none'}
              className={isAvailable || isSaved ? 'text-brown' : 'text-light'}
            />
          </button>
          <button
            type="button"
            className="p-0 bg-transparent border-0"
            aria-label={`把 ${product.title} 加入購物車`}
            disabled={!isAvailable}
            onClick={() => changeQuantity(product.id, 1)}
          >
            <ShoppingCart size={24} className={isAvailable ? 'text-brown' : 'text-light'} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
