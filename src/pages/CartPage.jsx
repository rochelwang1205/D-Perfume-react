import { Link } from 'react-router-dom'
import ProductStatus from '../components/ProductStatus'
import { useShop } from '../context/shop'
import { useProducts } from '../hooks/useProducts'

const CartPage = () => {
  const { status, products } = useProducts()
  const { cart, changeQuantity } = useShop()

  if (status !== 'ready') return <ProductStatus status={status} />

  const items = products
    .filter((product) => cart[product.id])
    .map((product) => ({ ...product, quantity: cart[product.id] }))
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="container py-5 font-monospace" style={{ maxWidth: '800px' }}>
      <h1 className="fs-2 text-center mb-4">購物車</h1>

      {items.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-3">購物車是空的</p>
          <Link to="/product" className="btn btn-outline-dark rounded-pill px-4">看看商品</Link>
        </div>
      ) : (
        <>
          <ul className="list-unstyled">
            {items.map((item) => (
              <li key={item.id} className="d-flex align-items-center gap-3 border-bottom py-3">
                <img
                  src={item.image}
                  alt=""
                  width="80"
                  height="80"
                  className="object-fit-cover rounded flex-shrink-0"
                />
                <div className="flex-grow-1">
                  <h2 className="fs-5 mb-1">{item.title}</h2>
                  <p className="mb-2">${item.price}</p>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-dark"
                      aria-label={`減少 ${item.title}`}
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-dark"
                      aria-label={`增加 ${item.title}`}
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-brown"
                      aria-label={`移除 ${item.title}`}
                      onClick={() => changeQuantity(item.id, -item.quantity)}
                    >
                      移除
                    </button>
                  </div>
                </div>
                <strong>${item.price * item.quantity}</strong>
              </li>
            ))}
          </ul>
          <p className="text-end fs-4">總計 <strong>${total}</strong></p>
          <p className="text-end text-muted">這是練習作品，沒有結帳功能。</p>
        </>
      )}
    </main>
  )
}

export default CartPage
