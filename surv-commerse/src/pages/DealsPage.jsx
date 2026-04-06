import { Link } from 'react-router-dom'

const deals = [
  {
    id: 1,
    title: 'Fresh produce combo',
    discount: 'Up to 30% off',
    text: 'Daily-picked fruit and veggie packs with limited-time pricing.',
  },
  {
    id: 2,
    title: 'Family pantry bundle',
    discount: 'Save 18%',
    text: 'Stock essential pantry goods with one smart checkout.',
  },
  {
    id: 3,
    title: 'Weekend express deals',
    discount: 'Free shipping',
    text: 'Friday to Sunday orders ship free over the threshold.',
  },
]

function DealsPage() {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Special offers</span>
          <h1>Deals & Campaigns</h1>
          <p>Weekly promotions crafted for frequent shoppers and family baskets.</p>
        </div>

        <div className="surv-account-cards">
          {deals.map((deal) => (
            <article key={deal.id}>
              <h3>{deal.title}</h3>
              <p>{deal.text}</p>
              <span className="surv-shop-toolbar__count">{deal.discount}</span>
              <div className="mt-3">
                <Link to="/shop" className="surv-btn-main">
                  Shop this deal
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
