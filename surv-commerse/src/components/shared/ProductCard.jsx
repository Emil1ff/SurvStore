import { useState } from 'react'
import { Link } from 'react-router-dom'

function ProductCard({
  product,
  onAddToCart,
  onOpenQuickView,
  onToggleWishlist,
  isWishlisted,
}) {
  const [quantity, setQuantity] = useState(1)

  const increment = () => setQuantity((prev) => prev + 1)
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity)
    }
  }

  return (
    <div className="product-item">
      {product.badge && <span className="badge bg-success position-absolute m-3">{product.badge}</span>}
      <button
        type="button"
        className={`btn-wishlist ${isWishlisted ? 'is-active' : ''}`}
        aria-label="Toggle wishlist"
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
      <span className="price">${product.price.toFixed(2)}</span>
      <div className="d-flex align-items-center justify-content-between">
        <div className="input-group product-qty">
          <span className="input-group-btn">
            <button type="button" className="quantity-left-minus btn btn-danger btn-number" onClick={decrement}>
              -
            </button>
          </span>
          <input
            type="text"
            className="form-control input-number"
            value={quantity}
            readOnly
            aria-label="Quantity"
          />
          <span className="input-group-btn">
            <button type="button" className="quantity-right-plus btn btn-success btn-number" onClick={increment}>
              +
            </button>
          </span>
        </div>
        <div className="surv-product-card__actions">
          {onOpenQuickView && (
            <button
              type="button"
              className="surv-product-card__quick"
              onClick={() => onOpenQuickView(product)}
            >
              Quick view
            </button>
          )}
          <button type="button" className="nav-link" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
