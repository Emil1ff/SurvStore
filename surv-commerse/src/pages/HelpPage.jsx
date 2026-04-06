import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const faqs = [
  {
    id: 1,
    category: 'delivery',
    q: 'How long does delivery take?',
    a: 'Most city orders arrive same day, other zones within next day slots.',
  },
  {
    id: 2,
    category: 'returns',
    q: 'Can I return fresh items?',
    a: 'Yes, if quality expectations are not met we issue replacement or refund.',
  },
  {
    id: 3,
    category: 'account',
    q: 'How do I update saved address?',
    a: 'Open Account page and edit delivery details under profile settings.',
  },
  {
    id: 4,
    category: 'payments',
    q: 'What payment methods are accepted?',
    a: 'Cards and major local payment options are supported on checkout.',
  },
  {
    id: 5,
    category: 'orders',
    q: 'How can I reorder a previous basket?',
    a: 'Go to My Orders and use the Reorder action for any saved order.',
  },
]

function HelpPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [openFaqId, setOpenFaqId] = useState(null)

  const categories = ['all', ...new Set(faqs.map((item) => item.category))]

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return faqs.filter((item) => {
      const categoryMatch = activeCategory === 'all' || item.category === activeCategory
      const queryMatch =
        normalizedQuery.length === 0 ||
        item.q.toLowerCase().includes(normalizedQuery) ||
        item.a.toLowerCase().includes(normalizedQuery)

      return categoryMatch && queryMatch
    })
  }, [activeCategory, query])

  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Support</span>
          <h1>Help Center</h1>
          <p>Quick answers and support paths for orders, payments, and account settings.</p>
        </div>

        <div className="surv-help-search">
          <input
            type="search"
            placeholder="Search help topics"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="surv-shop-toolbar__tabs" role="tablist" aria-label="FAQ category filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'is-active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="surv-help-accordion">
          {filteredFaqs.map((item) => {
            const isOpen = openFaqId === item.id

            return (
              <article key={item.id} className={`surv-help-item ${isOpen ? 'is-open' : ''}`}>
                <button type="button" onClick={() => setOpenFaqId(isOpen ? null : item.id)}>
                  <h3>{item.q}</h3>
                  <span>{isOpen ? '-' : '+'}</span>
                </button>
                {isOpen && <p>{item.a}</p>}
              </article>
            )
          })}
        </div>

        <div className="surv-account-cards mt-3">
          <article>
            <h3>Still need help?</h3>
            <p>Open account sign-in and contact support directly from your dashboard.</p>
            <Link to="/account" className="surv-btn-main">
              Go to account
            </Link>
          </article>
          <article>
            <h3>Track your order fast</h3>
            <p>Use the orders page to check status and reorder with one click.</p>
            <Link to="/orders" className="surv-btn-ghost">
              Open orders
            </Link>
          </article>
        </div>
      </section>
    </main>
  )
}

export default HelpPage
