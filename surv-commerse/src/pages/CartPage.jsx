import { Link } from 'react-router-dom'

function CartPage({ cartItems, subtotal, onIncrement, onDecrement, onRemove }) {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Basket</span>
          <h1>Your Cart</h1>
          <p>Review quantities, remove items, and continue to checkout when ready.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="surv-empty-state">
            <h2>Your cart is empty</h2>
            <p>Explore the catalog and add products to start your order.</p>
            <Link to="/shop" className="surv-btn-main">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="surv-cart-layout">
            <div className="surv-cart-table-wrap">
              <table className="surv-cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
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
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="surv-cart-summary">
              <h3>Order summary</h3>
              <div>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div>
                <span>Shipping</span>
                <strong>Free</strong>
              </div>
              <div>
                <span>Total</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <Link to="/checkout" className="surv-btn-main">
                Proceed to checkout
              </Link>
              <Link to="/shop" className="surv-btn-ghost">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}

export default CartPage
