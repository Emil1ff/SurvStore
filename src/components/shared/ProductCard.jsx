import { Link } from 'react-router-dom'

function ProductCard({
  product,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  isWishlisted,
}) {
  const discountPercent = Number(product.discountPercent || 0)
  const hasDiscount = discountPercent > 0
  const oldPrice = hasDiscount
    ? Number(product.oldPrice || (product.price / (1 - discountPercent / 100))).toFixed(2)
    : null
  const currentPrice = Number(product.price).toFixed(2)

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product, 1)
    }
  }

  return (
    <div className={`product-item ${hasDiscount ? 'has-discount' : ''}`}>
      {hasDiscount && <span className="surv-product-card__discount">-{discountPercent}%</span>}
      <button
        type="button"
        className={`btn-wishlist ${isWishlisted ? 'is-active' : ''}`}
        aria-label="İstək siyahısını dəyiş"
        onClick={() => onToggleWishlist?.(product.id)}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>
      <figure>
        <Link to={`/product/${product.id}`} className="surv-product-card__thumb" title={product.name}>
          <img src={product.image} className="tab-image" alt={product.name} />
        </Link>
      </figure>
      <h3>
        <Link to={`/product/${product.id}`}>{product.name}</Link>
      </h3>
      <span className="qty">{product.unit}</span>
      <span className="rating">★ {product.rating}</span>

      <div className="surv-product-card__price-row">
        {hasDiscount && <span className="surv-product-card__old-price">{oldPrice} ₼</span>}
        <span className="price">{currentPrice} ₼</span>
        {hasDiscount && <span className="surv-product-card__off">-{discountPercent}%</span>}
      </div>

      <div className="surv-product-card__actions">
        {onOpenQuickView && (
          <button
            type="button"
            className="surv-product-card__quick"
            onClick={() => onOpenQuickView(product)}
          >
            Sürətli baxış
          </button>
        )}
        <button type="button" className="nav-link" onClick={handleAddToCart}>
          Səbətə əlavə et
        </button>
      </div>
    </div>
  )
}

export default ProductCard
