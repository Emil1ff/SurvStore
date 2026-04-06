import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navItems } from '../../data/homeData'

function Header({ onOpenAuth, onOpenCartDrawer, cartCount, cartSubtotal, wishlistCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNavPinned, setIsNavPinned] = useState(false)
  const [navHeight, setNavHeight] = useState(0)
  const topSectionRef = useRef(null)
  const navWrapRef = useRef(null)

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const updateHeaderState = () => {
      const topHeight = topSectionRef.current?.offsetHeight ?? 0
      const nextNavHeight = navWrapRef.current?.offsetHeight ?? 0
      const shouldPin = window.scrollY > topHeight

      setIsNavPinned(shouldPin)
      setNavHeight(nextNavHeight)
    }

    updateHeaderState()
    window.addEventListener('scroll', updateHeaderState, { passive: true })
    window.addEventListener('resize', updateHeaderState)

    return () => {
      window.removeEventListener('scroll', updateHeaderState)
      window.removeEventListener('resize', updateHeaderState)
    }
  }, [])

  return (
    <header
      className={`surv-header ${isNavPinned ? 'is-nav-pinned' : ''}`}
      style={isNavPinned ? { paddingBottom: `${navHeight}px` } : undefined}
    >
      <div className="container-fluid">
        <div ref={topSectionRef} className="surv-header__top">
          <div className="surv-header__promo">
            <span>Fresh stock dropped today.</span>
            <Link to="/shop">Explore deals</Link>
          </div>

          <div className="surv-header__main">
            <Link to="/" className="surv-header__logo" aria-label="Surv Store Home">
              <span className="surv-header__brandmark">Surv Store</span>
            </Link>

            <form className="surv-header__search" onSubmit={(event) => event.preventDefault()}>
              <select className="surv-header__search-select" defaultValue="All Categories">
                <option>All Categories</option>
                <option>Groceries</option>
                <option>Drinks</option>
                <option>Chocolates</option>
              </select>
              <input
                type="text"
                className="surv-header__search-input"
                placeholder="Search for more than 20,000 products"
              />
              <button type="submit" className="surv-header__search-button">
                Search
              </button>
            </form>

            <div className="surv-header__utility">
              <div className="surv-header__support">
                <small>Support</small>
                <strong>+980-34984089</strong>
              </div>

              <ul className="surv-header__icons" aria-label="Quick actions">
                <li>
                  <button type="button" aria-label="Account" onClick={onOpenAuth}>
                    AC
                  </button>
                </li>
                <li>
                  <Link to="/wishlist" aria-label="Wishlist">
                    WL{wishlistCount > 0 ? ` ${wishlistCount}` : ''}
                  </Link>
                </li>
              </ul>

              <button type="button" className="surv-header__cart" onClick={onOpenCartDrawer}>
                <span>Your Cart ({cartCount})</span>
                <strong>${cartSubtotal.toFixed(2)}</strong>
              </button>
            </div>
          </div>
        </div>

        <div ref={navWrapRef} className="surv-header__nav-wrap">
          <button
            type="button"
            className="surv-header__menu-toggle"
            onClick={handleMenuToggle}
            aria-expanded={isMenuOpen}
            aria-controls="surv-header-nav"
          >
            Menu
          </button>

          <div className="surv-header__department">
            <label htmlFor="department-select">Department</label>
            <select id="department-select" defaultValue="Shop by Departments">
              <option>Shop by Departments</option>
              <option>Groceries</option>
              <option>Drinks</option>
              <option>Chocolates</option>
            </select>
          </div>

          <ul
            id="surv-header-nav"
            className={`surv-header__nav ${isMenuOpen ? 'is-open' : ''}`}
          >
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Header
