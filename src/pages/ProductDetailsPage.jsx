import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/shared/ProductCard'
import { catalogProducts } from '../data/homeData'

function ProductDetailsPage({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  const { productId } = useParams()

  const product = useMemo(
    () => catalogProducts.find((item) => String(item.id) === String(productId)),
    [productId]
  )

  const relatedProducts = useMemo(() => {
    if (!product) {
      return []
    }

    return catalogProducts
      .filter((item) => item.id !== product.id && item.group === product.group)
      .slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <main className="surv-page py-5">
        <section className="container-fluid">
          <div className="surv-empty-state">
            <h1>Məhsul tapılmadı</h1>
            <p>Bu məhsul hazırkı kataloqda mövcud deyil.</p>
            <Link to="/shop" className="surv-btn-main">
              Mağazaya qayıt
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Məhsul detalları</span>
          <h1>{product.name}</h1>
          <p>Qiyməti və məhsul detallarını yoxla, məhsulu dərhal səbətə əlavə et.</p>
        </div>

        <div className="surv-product-detail">
          <div className="surv-product-detail__media">
            {product.badge && <span className="badge bg-success">{product.badge}</span>}
            <img src={product.image} alt={product.name} />
          </div>

          <div className="surv-product-detail__content">
            <h2>{product.name}</h2>
            <p>Vahid: {product.unit}</p>
            <span className="surv-product-detail__rating">Reytinq: {product.rating}</span>
            <strong className="surv-product-detail__price">${product.price.toFixed(2)}</strong>
            <p>
              Seçilmiş təchizatçılardan gələn təzə Surv Store məhsulu. Yüksək dad keyfiyyəti,
              səliqəli qablaşdırma və sürətli çatdırılma seçimləri.
            </p>

            <div className="surv-product-detail__actions">
              <button type="button" className="surv-btn-main" onClick={() => onAddToCart(product, 1)}>
                Səbətə əlavə et
              </button>
              <button
                type="button"
                className="surv-btn-ghost"
                onClick={() => onToggleWishlist(product.id)}
              >
                {isWishlisted?.(product.id) ? 'İstək siyahısından sil' : 'İstək siyahısına əlavə et'}
              </button>
              <button
                type="button"
                className="surv-btn-ghost"
                onClick={() => onOpenQuickView(product)}
              >
                Sürətli baxışı aç
              </button>
              <Link to="/shop" className="surv-btn-ghost">
                Mağazaya qayıt
              </Link>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="container-fluid py-4">
          <div className="surv-page-head">
            <span className="surv-page-head__eyebrow">Bunlar da maraqlı ola bilər</span>
            <h2>Oxşar məhsullar</h2>
          </div>
          <div className="row g-3">
            {relatedProducts.map((item) => (
              <div key={item.id} className="col-sm-6 col-lg-3">
                <ProductCard
                  product={item}
                  onAddToCart={onAddToCart}
                  onOpenQuickView={onOpenQuickView}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={Boolean(isWishlisted?.(item.id))}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export default ProductDetailsPage
