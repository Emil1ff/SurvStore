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
          <span className="surv-page-head__eyebrow">Saxlanan məhsullar</span>
          <h1>İstək siyahısı</h1>
          <p>Məhsulları sonra almaq üçün burada saxla və hazır olduqda səbətə köçür.</p>
        </div>

        {products.length === 0 ? (
          <div className="surv-account-cards">
            <article>
              <h3>Hələ saxlanmış məhsul yoxdur</h3>
              <p>Kataloqa bax və sevdiklərini saxlayaraq ağıllı siyahı yarat.</p>
              <Link to="/shop" className="surv-btn-main">
                Məhsullara bax
              </Link>
            </article>

            <article>
              <h3>İstək siyahısı məsləhəti</h3>
              <p>Maaş gününə qədər məhsulları istək siyahısında saxla, sonra bir kliklə səbətə əlavə et.</p>
              <Link to="/deals" className="surv-btn-ghost">
                Cari endirimlərə bax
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
