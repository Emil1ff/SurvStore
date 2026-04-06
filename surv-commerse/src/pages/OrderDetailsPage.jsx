import { Link, useParams } from 'react-router-dom'

function OrderDetailsPage({ orders = [], onReorder }) {
  const { orderId } = useParams()
  const order = orders.find((item) => item.id === orderId)

  if (!order) {
    return (
      <main className="surv-page py-5">
        <section className="container-fluid">
          <div className="surv-empty-state">
            <h1>Order not found</h1>
            <p>The selected order does not exist in your current history.</p>
            <Link to="/orders" className="surv-btn-main">
              Back to orders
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
          <span className="surv-page-head__eyebrow">Order detail</span>
          <h1>{order.id}</h1>
          <p>Placed on {new Date(order.createdAt).toLocaleDateString('en-GB')} with status {order.status}.</p>
        </div>

        <div className="surv-checkout-layout">
          <div className="surv-cart-table-wrap">
            <table className="surv-cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={`${order.id}-${item.id}`}>
                    <td>{item.name}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td>${item.lineTotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="surv-checkout-summary">
            <h3>Shipping</h3>
            <ul>
              <li>
                <span>Name</span>
                <strong>{order.shipping.fullName || '-'}</strong>
              </li>
              <li>
                <span>Phone</span>
                <strong>{order.shipping.phone || '-'}</strong>
              </li>
              <li>
                <span>Address</span>
                <strong>{order.shipping.address || '-'}</strong>
              </li>
              <li>
                <span>Card</span>
                <strong>**** **** **** {order.payment.cardLast4 || '----'}</strong>
              </li>
            </ul>
            <div className="surv-checkout-summary__total">
              <span>Total</span>
              <strong>${order.total.toFixed(2)}</strong>
            </div>
            <button type="button" className="surv-btn-main" onClick={() => onReorder(order.id)}>
              Reorder items
            </button>
            <Link to="/orders" className="surv-btn-ghost">
              Back to orders
            </Link>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default OrderDetailsPage
