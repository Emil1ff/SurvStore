import { Link } from 'react-router-dom'

function OrdersPage({ orders = [], onReorder }) {
  const statusLabelByKey = {
    processing: 'Emal olunur',
  }

  const getStatusLabel = (status) => {
    const normalizedStatus = String(status || '').toLowerCase()
    return statusLabelByKey[normalizedStatus] || status
  }

  const formatDate = (dateValue) =>
    new Date(dateValue).toLocaleDateString('az-AZ', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Sifariş tarixçəsi</span>
          <h1>Sifarişlərim</h1>
          <p>Hər sifarişin statusunu izlə və tez-tez aldığın məhsulları sürətlə yenidən sifariş et.</p>
        </div>

        {orders.length === 0 ? (
          <div className="surv-empty-state">
            <h2>Hələ sifariş tarixçəsi yoxdur</h2>
            <p>Təsdiqlənən sifarişlərin burada canlı status yenilənmələri ilə görünəcək.</p>
            <Link to="/shop" className="surv-btn-main">
              Alış-verişə başla
            </Link>
          </div>
        ) : (
          <div className="surv-cart-table-wrap">
            <table className="surv-cart-table">
              <thead>
                <tr>
                    <th>Sifariş ID</th>
                    <th>Tarix</th>
                    <th>Vəziyyət</th>
                    <th>Yekun</th>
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
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>
                      <div className="surv-product-detail__actions">
                        <Link to={`/orders/${order.id}`} className="surv-btn-ghost">
                          Detallar
                        </Link>
                        <button type="button" className="surv-btn-main" onClick={() => onReorder(order.id)}>
                          Yenidən sifariş et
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
