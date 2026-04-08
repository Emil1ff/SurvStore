import { Link } from 'react-router-dom'

const deals = [
  {
    id: 1,
    title: 'Təzə məhsul kombosu',
    discount: '30%-dək endirim',
    text: 'Hər gün seçilən meyvə-tərəvəz paketləri məhdud müddətli qiymətlərlə.',
  },
  {
    id: 2,
    title: 'Ailə mətbəx paketi',
    discount: '18% qənaət et',
    text: 'Əsas mətbəx məhsullarını bir ağıllı ödənişlə topla.',
  },
  {
    id: 3,
    title: 'Həftəsonu ekspres endirimlər',
    discount: 'Pulsuz çatdırılma',
    text: 'Cümədən bazara limitdən yuxarı sifarişlər pulsuz çatdırılır.',
  },
]

function DealsPage() {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Xüsusi təkliflər</span>
          <h1>Endirimlər və kampaniyalar</h1>
          <p>Tez-tez alış-veriş edənlər və ailə səbətləri üçün həftəlik kampaniyalar.</p>
        </div>

        <div className="surv-account-cards">
          {deals.map((deal) => (
            <article key={deal.id}>
              <h3>{deal.title}</h3>
              <p>{deal.text}</p>
              <span className="surv-shop-toolbar__count">{deal.discount}</span>
              <div className="mt-3">
                <Link to="/shop" className="surv-btn-main">
                  Bu endirimdən yararlan
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default DealsPage
