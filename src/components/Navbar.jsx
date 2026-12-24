import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Contact, Heart, Menu, ShoppingCart, Store, User } from 'lucide-react'
import logo from '../assets/dPerfume.png'
import { useShop } from '../context/shop'

const product = { label: 'Product', to: '/product', Icon: Store }
const login = { label: 'Log In', to: '/login', Icon: User }
const wishlist = { label: 'Wishlist', to: '/wishlist', Icon: Heart }
const cart = { label: 'Cart', to: '/cart', Icon: ShoppingCart }
const blog = { label: 'Blog', to: '/blog', Icon: BookOpen }
const contact = { label: 'Contact', to: '/contact', Icon: Contact }

const desktopItems = [product, login, wishlist, cart]
const mobileItems = [product, wishlist, blog, contact, login]

const Navbar = () => {
  const { cartCount } = useShop()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 container" aria-label="主選單">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="D'Perfume" style={{ maxHeight: '50px' }} />
        </Link>

        {/* Desktop Navigation */}
        <ul className="navbar-nav d-none d-lg-flex flex-row gap-3">
          {desktopItems.map(({ label, to, Icon }) => (
            <li key={to} className="nav-item">
              <Link to={to} className="nav-link d-flex align-items-center">
                <Icon size={24} className="me-1" aria-hidden="true" />
                {label}
                {to === '/cart' && ` (${cartCount})`}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation */}
        <div className="d-lg-none d-flex align-items-center">
          <Link
            to="/cart"
            className="position-relative me-4 text-dark"
            aria-label={`購物車，${cartCount} 件商品`}
            onClick={closeMenu}
          >
            <ShoppingCart size={24} aria-hidden="true" />
            {cartCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: '0.6rem' }}
              >
                {cartCount}
              </span>
            )}
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-label="開啟選單"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Offcanvas */}
      {isMenuOpen && (
        <div
          className="offcanvas offcanvas-top show h-auto d-lg-none"
          style={{ visibility: 'visible', backgroundColor: 'white' }}
        >
          <div className="offcanvas-header justify-content-end">
            <button type="button" className="btn-close" aria-label="關閉選單" onClick={closeMenu} />
          </div>
          <div className="offcanvas-body bg-darkgray">
            <ul className="list-unstyled">
              {mobileItems.map(({ label, to, Icon }) => (
                <li key={to} className="mb-3 border-bottom pb-2">
                  <Link
                    to={to}
                    className="text-decoration-none text-white d-flex align-items-center justify-content-center"
                    onClick={closeMenu}
                  >
                    <Icon size={24} className="me-2" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
