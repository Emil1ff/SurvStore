import { Link, useParams } from 'react-router-dom'

function OrderDetailsPage({ orders = [], onReorder }) {
  const { orderId } = useParams()
  const order = orders.find((item) => item.id === orderId)
  const statusLabelByKey = {
    processing: 'Emal olunur',
  }

  const getStatusLabel = (status) => {
    const normalizedStatus = String(status || '').toLowerCase()
    return statusLabelByKey[normalizedStatus] || status
  }

  if (!order) {
    return (
      <main className="surv-page py-5">
        <section className="container-fluid">
          <div className="surv-empty-state">
            <h1>Sifariş tapılmadı</h1>
            <p>Seçilən sifariş mövcud tarixçəndə tapılmadı.</p>
            <Link to="/orders" className="surv-btn-main">
              Sifarişlərə qayıt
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
          <span className="surv-page-head__eyebrow">Sifariş detalı</span>
          <h1>{order.id}</h1>
          <p>
            {new Date(order.createdAt).toLocaleDateString('az-AZ')} tarixində yaradılıb, vəziyyət: {getStatusLabel(order.status)}.
          </p>
        </div>

        <div className="surv-checkout-layout">
          <div className="surv-cart-table-wrap">
            <table className="surv-cart-table">
              <thead>
                <tr>
                    <th>Məhsul</th>
                    <th>Qiymət</th>
                    <th>Miqdar</th>
                    <th>Cəm</th>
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
            <h3>Çatdırılma</h3>
            <ul>
              <li>
                <span>Ad</span>
                <strong>{order.shipping.fullName || '-'}</strong>
              </li>
              <li>
                <span>Telefon</span>
                <strong>{order.shipping.phone || '-'}</strong>
              </li>
              <li>
                <span>Ünvan</span>
                <strong>{order.shipping.address || '-'}</strong>
              </li>
              <li>
                <span>Kart</span>
                <strong>**** **** **** {order.payment.cardLast4 || '----'}</strong>
              </li>
            </ul>
            <div className="surv-checkout-summary__total">
              <span>Yekun</span>
              <strong>${order.total.toFixed(2)}</strong>
            </div>
            <button type="button" className="surv-btn-main" onClick={() => onReorder(order.id)}>
              Məhsulları yenidən sifariş et
            </button>
            <Link to="/orders" className="surv-btn-ghost">
              Sifarişlərə qayıt
            </Link>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default OrderDetailsPage
