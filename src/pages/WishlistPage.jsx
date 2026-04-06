import { Link } from 'react-router-dom'
import ProductCard from '../components/shared/ProductCard'

function WishlistPage({
  products = [],
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  isWishlisted,
}) {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Saved items</span>
          <h1>Wishlist</h1>
          <p>Keep products here for later and move them to cart when you are ready.</p>
        </div>

        {products.length === 0 ? (
          <div className="surv-account-cards">
            <article>
              <h3>No saved products yet</h3>
              <p>Browse catalog and start saving your favorites to build a smart list.</p>
              <Link to="/shop" className="surv-btn-main">
                Browse products
              </Link>
            </article>

            <article>
              <h3>Wishlist tips</h3>
              <p>Use wishlist before payday, then bulk add to cart in one click.</p>
              <Link to="/deals" className="surv-btn-ghost">
                See current deals
              </Link>
            </article>
          </div>
        ) : (
          <div className="row g-3">
            {products.map((product) => (
              <div key={product.id} className="col-sm-6 col-lg-4 col-xl-3">
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onOpenQuickView={onOpenQuickView}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted(product.id)}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default WishlistPage
