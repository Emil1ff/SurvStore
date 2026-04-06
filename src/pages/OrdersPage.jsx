import { Link } from 'react-router-dom'

function OrdersPage({ orders = [], onReorder }) {
  const formatDate = (dateValue) =>
    new Date(dateValue).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Order history</span>
          <h1>My Orders</h1>
          <p>Track every order status and quickly reorder your frequent essentials.</p>
        </div>

        {orders.length === 0 ? (
          <div className="surv-empty-state">
            <h2>No order history yet</h2>
            <p>Your placed orders will appear here with live status updates.</p>
            <Link to="/shop" className="surv-btn-main">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="surv-cart-table-wrap">
            <table className="surv-cart-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>
                      <span
                        className={`surv-status surv-status--${order.status
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>
                      <div className="surv-product-detail__actions">
                        <Link to={`/orders/${order.id}`} className="surv-btn-ghost">
                          Details
                        </Link>
                        <button type="button" className="surv-btn-main" onClick={() => onReorder(order.id)}>
                          Reorder
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default OrdersPage
