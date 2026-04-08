import { useEffect, useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import ToastStack from './components/feedback/ToastStack'
import AuthModal from './components/modals/AuthModal'
import NewsletterModal from './components/modals/NewsletterModal'
import QuickViewModal from './components/modals/QuickViewModal'
import SideCartDrawer from './components/modals/SideCartDrawer'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import { catalogProducts } from './data/homeData'
import AccountPage from './pages/AccountPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import DealsPage from './pages/DealsPage'
import HelpPage from './pages/HelpPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import OrdersPage from './pages/OrdersPage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import ShopPage from './pages/ShopPage'
import WishlistPage from './pages/WishlistPage'

const CART_STORAGE_KEY = 'surv-store-cart'
const CHECKOUT_STORAGE_KEY = 'surv-store-checkout'
const WISHLIST_STORAGE_KEY = 'surv-store-wishlist'
const ORDERS_STORAGE_KEY = 'surv-store-orders'

const initialCheckoutDraft = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  zip: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
}

function App() {
  const [cart, setCart] = useState(() => {
    if (typeof window === 'undefined') {
      return []
    }

    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [checkoutDraft, setCheckoutDraft] = useState(() => {
    if (typeof window === 'undefined') {
      return initialCheckoutDraft
    }

    try {
      const saved = window.localStorage.getItem(CHECKOUT_STORAGE_KEY)
      return saved ? { ...initialCheckoutDraft, ...JSON.parse(saved) } : initialCheckoutDraft
    } catch {
      return initialCheckoutDraft
    }
  })
  const [wishlist, setWishlist] = useState(() => {
    if (typeof window === 'undefined') {
      return []
    }

    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [orders, setOrders] = useState(() => {
    if (typeof window === 'undefined') {
      return []
    }

    try {
      const saved = window.localStorage.getItem(ORDERS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false)
  const [isSideCartOpen, setIsSideCartOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  const productsById = useMemo(
    () => new Map(catalogProducts.map((product) => [product.id, product])),
    []
  )

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = productsById.get(item.id)

          if (!product) {
            return null
          }

          const lineTotal = product.price * item.quantity
          return {
            ...product,
            quantity: item.quantity,
            lineTotal,
          }
        })
        .filter(Boolean),
    [cart, productsById]
  )

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  )

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  )

  const wishlistProducts = useMemo(
    () => wishlist.map((productId) => productsById.get(productId)).filter(Boolean),
    [wishlist, productsById]
  )

  const wishlistCount = wishlistProducts.length

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    window.localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkoutDraft))
  }, [checkoutDraft])

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    if (toasts.length === 0) {
      return undefined
    }

    const latestToast = toasts[toasts.length - 1]
    const timeoutId = window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== latestToast.id))
    }, 2600)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [toasts])

  const addToast = (message, type = 'info') => {
    setToasts((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        message,
        type,
      },
    ])
  }

  const removeToast = (toastId) => {
    setToasts((prev) => prev.filter((item) => item.id !== toastId))
  }

  const isWishlisted = (productId) => wishlist.includes(productId)

  const toggleWishlist = (productId) => {
    const product = productsById.get(productId)
    const isSaved = wishlist.includes(productId)

    setWishlist((prev) =>
      isSaved ? prev.filter((item) => item !== productId) : [...prev, productId]
    )

    if (product) {
      addToast(
        isSaved
          ? `${product.name} istək siyahısından silindi`
          : `${product.name} istək siyahısına əlavə edildi`,
        isSaved ? 'warning' : 'success'
      )
    }
  }

  const handleAddToCart = (product, quantity = 1) => {
    addToast(`${product.name} səbətə əlavə edildi`, 'success')
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...prev, { id: product.id, quantity }]
    })
  }

  const incrementCartItem = (productId) => {
    const product = productsById.get(productId)

    if (product) {
      addToast(`${product.name} miqdarı artırıldı`, 'info')
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decrementCartItem = (productId) => {
    const product = productsById.get(productId)

    if (product) {
      addToast(`${product.name} miqdarı azaldıldı`, 'info')
    }

    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeCartItem = (productId) => {
    const product = productsById.get(productId)

    if (product) {
      addToast(`${product.name} səbətdən silindi`, 'warning')
    }

    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const placeOrder = () => {
    if (cart.length === 0) {
      addToast('Sifarişi təsdiqləmədən əvvəl səbətə məhsul əlavə et', 'warning')
      return
    }

    const orderId = `SRV-${Date.now().toString().slice(-6)}`
    const createdAt = new Date().toISOString()

    const nextOrder = {
      id: orderId,
      createdAt,
      status: 'processing',
      total: cartSubtotal,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
        unit: item.unit,
      })),
      shipping: {
        fullName: checkoutDraft.fullName,
        phone: checkoutDraft.phone,
        address: checkoutDraft.address,
        city: checkoutDraft.city,
        zip: checkoutDraft.zip,
      },
      payment: {
        cardLast4: checkoutDraft.cardNumber.replace(/\D/g, '').slice(-4),
      },
    }

    setOrders((prev) => [nextOrder, ...prev])

    setCart([])
    setCheckoutDraft(initialCheckoutDraft)
    addToast(`Sifariş ${orderId} uğurla yaradıldı`, 'success')
  }

  const reorderFromOrder = (orderId) => {
    const selectedOrder = orders.find((order) => order.id === orderId)

    if (!selectedOrder || !selectedOrder.items?.length) {
      addToast('Bu sifariş üçün yenidən sifariş ediləcək məhsul tapılmadı', 'warning')
      return
    }

    setCart((prev) => {
      const quantityById = new Map(prev.map((item) => [item.id, item.quantity]))

      selectedOrder.items.forEach((item) => {
        quantityById.set(item.id, (quantityById.get(item.id) || 0) + item.quantity)
      })

      return Array.from(quantityById.entries()).map(([id, quantity]) => ({ id, quantity }))
    })

    addToast(`${orderId} sifarişindəki məhsullar səbətə əlavə edildi`, 'success')
  }

  return (
    <>
      <Header
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenCartDrawer={() => setIsSideCartOpen(true)}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        wishlistCount={wishlistCount}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onAddToCart={handleAddToCart}
              onOpenQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <ShopPage
              onAddToCart={handleAddToCart}
              onOpenQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route path="/deals" element={<DealsPage />} />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              products={wishlistProducts}
              onAddToCart={handleAddToCart}
              onOpenQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/orders"
          element={<OrdersPage orders={orders} onReorder={reorderFromOrder} />}
        />
        <Route
          path="/orders/:orderId"
          element={<OrderDetailsPage orders={orders} onReorder={reorderFromOrder} />}
        />
        <Route path="/help" element={<HelpPage />} />
        <Route
          path="/product/:productId"
          element={
            <ProductDetailsPage
              onAddToCart={handleAddToCart}
              onOpenQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              isWishlisted={isWishlisted}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              subtotal={cartSubtotal}
              onIncrement={incrementCartItem}
              onDecrement={decrementCartItem}
              onRemove={removeCartItem}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cartItems={cartItems}
              subtotal={cartSubtotal}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              draft={checkoutDraft}
              onDraftChange={setCheckoutDraft}
              onPlaceOrder={placeOrder}
            />
          }
        />
        <Route
          path="/account"
          element={<AccountPage onOpenAuth={() => setIsAuthModalOpen(true)} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />

      <button
        type="button"
        className="surv-floating-newsletter"
        onClick={() => setIsNewsletterOpen(true)}
      >
        Təklif pəncərəsini aç
      </button>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
      <QuickViewModal
        key={quickViewProduct?.id ?? 'quick-view-empty'}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <NewsletterModal
        isOpen={isNewsletterOpen}
        onClose={() => setIsNewsletterOpen(false)}
      />
      <SideCartDrawer
        isOpen={isSideCartOpen}
        onClose={() => setIsSideCartOpen(false)}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        onIncrement={incrementCartItem}
        onDecrement={decrementCartItem}
        onRemove={removeCartItem}
      />
      <ToastStack toasts={toasts} onDismiss={removeToast} />
    </>
  )
}

export default App
