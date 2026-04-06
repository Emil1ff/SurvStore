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
            <h1>Product not found</h1>
            <p>This product does not exist in the current catalog.</p>
            <Link to="/shop" className="surv-btn-main">
              Back to shop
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
          <span className="surv-page-head__eyebrow">Product details</span>
          <h1>{product.name}</h1>
          <p>Review pricing, unit details, and add this product to your cart instantly.</p>
        </div>

        <div className="surv-product-detail">
          <div className="surv-product-detail__media">
            {product.badge && <span className="badge bg-success">{product.badge}</span>}
            <img src={product.image} alt={product.name} />
          </div>

          <div className="surv-product-detail__content">
            <h2>{product.name}</h2>
            <p>Unit: {product.unit}</p>
            <span className="surv-product-detail__rating">Rating: {product.rating}</span>
            <strong className="surv-product-detail__price">${product.price.toFixed(2)}</strong>
            <p>
              Freshly sourced Surv Store product from our curated suppliers. Great taste,
              quality packing, and fast delivery options.
            </p>

            <div className="surv-product-detail__actions">
              <button type="button" className="surv-btn-main" onClick={() => onAddToCart(product, 1)}>
                Add to cart
              </button>
              <button
                type="button"
                className="surv-btn-ghost"
                onClick={() => onToggleWishlist(product.id)}
              >
                {isWishlisted?.(product.id) ? 'Remove from wishlist' : 'Save to wishlist'}
              </button>
              <button
                type="button"
                className="surv-btn-ghost"
                onClick={() => onOpenQuickView(product)}
              >
                Open quick view
              </button>
              <Link to="/shop" className="surv-btn-ghost">
                Back to shop
              </Link>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="container-fluid py-4">
          <div className="surv-page-head">
            <span className="surv-page-head__eyebrow">You may also like</span>
            <h2>Related products</h2>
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
