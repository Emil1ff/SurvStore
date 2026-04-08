import { Link } from 'react-router-dom'

function CartPage({ cartItems, subtotal, onIncrement, onDecrement, onRemove }) {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Səbət</span>
          <h1>Sənin səbətin</h1>
          <p>Miqdarları yoxla, məhsulları sil və hazır olduqda ödənişə keç.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="surv-empty-state">
            <h2>Səbətin hazırda boşdur</h2>
            <p>Sifarişə başlamaq üçün kataloqa bax və məhsul əlavə et.</p>
            <Link to="/shop" className="surv-btn-main">
              Mağazaya keç
            </Link>
          </div>
        ) : (
          <div className="surv-cart-layout">
            <div className="surv-cart-table-wrap">
              <table className="surv-cart-table">
                <thead>
                  <tr>
                    <th>Məhsul</th>
                    <th>Qiymət</th>
                    <th>Miqdar</th>
                    <th>Cəm</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="surv-cart-product">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <h3>{item.name}</h3>
                            <span>{item.unit}</span>
                          </div>
                        </div>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <div className="surv-qty-inline">
                          <button type="button" onClick={() => onDecrement(item.id)}>
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => onIncrement(item.id)}>
                            +
                          </button>
                        </div>
                      </td>
                      <td>${item.lineTotal.toFixed(2)}</td>
                      <td>
                        <button type="button" className="surv-link-btn" onClick={() => onRemove(item.id)}>
                          Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="surv-cart-summary">
              <h3>Sifariş xülasəsi</h3>
              <div>
                <span>Ara cəm</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div>
                <span>Çatdırılma</span>
                <strong>Pulsuz</strong>
              </div>
              <div>
                <span>Yekun</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <Link to="/checkout" className="surv-btn-main">
                Ödənişə keç
              </Link>
              <Link to="/shop" className="surv-btn-ghost">
                Alış-verişə davam et
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}

export default CartPage
