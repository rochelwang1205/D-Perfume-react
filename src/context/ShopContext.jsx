import { useStoredState } from '../hooks/useStoredState'
import { ShopContext } from './shop'

/** 收藏清單（商品 id 陣列）和購物車（商品 id 對應數量），重新整理後仍會保留。 */
export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useStoredState('wishlist', [])
  const [cart, setCart] = useStoredState('cart', {})

  const toggleWishlist = (id) =>
    setWishlist((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]))

  /** 數量是 0 時，商品會從購物車移除。 */
  const changeQuantity = (id, change) =>
    setCart(({ [id]: quantity = 0, ...rest }) =>
      quantity + change > 0 ? { ...rest, [id]: quantity + change } : rest,
    )

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)

  return (
    <ShopContext value={{ wishlist, toggleWishlist, cart, changeQuantity, cartCount }}>
      {children}
    </ShopContext>
  )
}
