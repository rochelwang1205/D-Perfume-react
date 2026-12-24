import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import { ShopProvider } from './context/ShopContext'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import WishlistPage from './pages/WishlistPage'
import CartPage from './pages/CartPage'
import MessagePage from './pages/MessagePage'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <ShopProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<MessagePage title="Log In" text="這個頁面還沒有完成。" />} />
        <Route path="/blog" element={<MessagePage title="Blog" text="這個頁面還沒有完成。" />} />
        <Route path="/contact" element={<MessagePage title="Contact" text="這個頁面還沒有完成。" />} />
        <Route path="*" element={<MessagePage title="找不到頁面" text="網址可能打錯了，或頁面已經移除。" />} />
      </Routes>
    </ShopProvider>
  )
}

export default App
