import { Link } from 'react-router-dom'

const FREE_SHIPPING_TARGET = 120

function SideCartDrawer({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  onIncrement,
  onDecrement,
  onRemove,
}) {
  if (!isOpen) {
    return null
  }

  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_TARGET) * 100, 100)
  const shippingRemaining = Math.max(FREE_SHIPPING_TARGET - subtotal, 0)

  return (
    <div className="surv-drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="surv-side-cart"
        role="dialog"
        aria-modal="true"
        aria-label="Səbət paneli"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="surv-side-cart__head">
          <h3>Sənin səbətin</h3>
          <button type="button" onClick={onClose} aria-label="Səbət panelini bağla">
            x
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="surv-side-cart__empty">
            <p>Səbətin hazırda boşdur.</p>
            <Link to="/shop" className="surv-btn-main" onClick={onClose}>
              Məhsullara bax
            </Link>
          </div>
        ) : (
          <>
            <div className="surv-side-cart__list">
              {cartItems.map((item) => (
                <article key={item.id} className="surv-side-cart__item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <span>${item.price.toFixed(2)}</span>
                    <div className="surv-qty-inline">
                      <button type="button" onClick={() => onDecrement(item.id)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onIncrement(item.id)}>
                        +
                      </button>
                    </div>
                  </div>
                  <button type="button" className="surv-link-btn" onClick={() => onRemove(item.id)}>
                    Sil
                  </button>
                </article>
              ))}
            </div>

            <div className="surv-side-cart__foot">
              <div className="surv-side-cart__shipping">
                <div className="surv-side-cart__shipping-copy">
                  {shippingRemaining > 0 ? (
                    <p>
                      Pulsuz çatdırılma üçün səbətə daha <strong>${shippingRemaining.toFixed(2)}</strong> əlavə et.
                    </p>
                  ) : (
                    <p>
                      <strong>Pulsuz çatdırılma aktivdir.</strong> Sifarişin bu kampaniyaya uyğundur.
                    </p>
                  )}
                </div>
                <div className="surv-side-cart__shipping-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(shippingProgress)}>
                  <span style={{ width: `${shippingProgress}%` }}></span>
                </div>
              </div>

              <div>
                <span>Ara cəm</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <Link to="/cart" className="surv-btn-ghost" onClick={onClose}>
                Səbət səhifəsini aç
              </Link>
              <Link to="/checkout" className="surv-btn-main" onClick={onClose}>
                Ödənişə keç
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default SideCartDrawer
