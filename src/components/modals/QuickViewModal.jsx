import { useState } from 'react'

function QuickViewModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return null
  }

  return (
    <div className="surv-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="surv-modal surv-quick-view"
        role="dialog"
        aria-modal="true"
        aria-label="Sürətli baxış"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="surv-modal__close" onClick={onClose} aria-label="Pəncərəni bağla">
          x
        </button>

        <div className="surv-quick-view__media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="surv-quick-view__content">
          <h3>{product.name}</h3>
          <p>{product.unit}</p>
          <span className="surv-quick-view__price">${product.price.toFixed(2)}</span>
          <p>
            Miqdar idarəetməsi ilə sürətli önbaxış. Lazım olduqda məhsul detal səhifəsini açın.
          </p>

          <div className="surv-qty-inline">
            <button type="button" onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}>
              -
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={() => setQuantity((prev) => prev + 1)}>
              +
            </button>
          </div>

          <button
            type="button"
            className="surv-btn-main"
            onClick={() => {
              onAddToCart(product, quantity)
              onClose()
            }}
          >
            Səbətə əlavə et
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuickViewModal
