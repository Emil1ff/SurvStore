import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const faqs = [
  {
    id: 1,
    category: 'delivery',
    q: 'Çatdırılma nə qədər vaxt aparır?',
    a: 'Şəhərdaxili sifarişlərin çoxu eyni gün, digər zonalar növbəti gün çatdırılır.',
  },
  {
    id: 2,
    category: 'returns',
    q: 'Təzə məhsulları qaytara bilərəm?',
    a: 'Bəli, keyfiyyət gözləntisi ödənməzsə dəyişdirilir və ya geri ödəniş edilir.',
  },
  {
    id: 3,
    category: 'account',
    q: 'Saxlanmış ünvanı necə yeniləyim?',
    a: 'Hesab səhifəsini açıb profil ayarlarından çatdırılma məlumatlarını dəyiş.',
  },
  {
    id: 4,
    category: 'payments',
    q: 'Hansı ödəniş üsulları qəbul olunur?',
    a: 'Ödəniş zamanı kartlar və əsas yerli ödəniş üsulları dəstəklənir.',
  },
  {
    id: 5,
    category: 'orders',
    q: 'Əvvəlki səbəti necə yenidən sifariş edim?',
    a: 'Sifarişlərim səhifəsinə keç və istənilən sifarişdə Yenidən sifariş et düyməsini istifadə et.',
  },
]

function HelpPage() {
  const categoryLabels = {
    all: 'hamısı',
    delivery: 'çatdırılma',
    returns: 'qaytarma',
    account: 'hesab',
    payments: 'ödənişlər',
    orders: 'sifarişlər',
  }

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
          <span className="surv-page-head__eyebrow">Dəstək</span>
          <h1>Yardım mərkəzi</h1>
          <p>Sifariş, ödəniş və hesab ayarları üçün sürətli cavablar və dəstək yolları.</p>
        </div>

        <div className="surv-help-search">
          <input
            type="search"
            placeholder="Yardım mövzularında axtar"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="surv-shop-toolbar__tabs" role="tablist" aria-label="FAQ kateqoriya filtrləri">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'is-active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {categoryLabels[category] || category}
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
            <h3>Hələ də köməyə ehtiyac var?</h3>
            <p>Hesabına daxil ol və paneldən birbaşa dəstəklə əlaqə saxla.</p>
            <Link to="/account" className="surv-btn-main">
              Hesaba keç
            </Link>
          </article>
          <article>
            <h3>Sifarişini tez izlə</h3>
            <p>Statusu yoxlamaq və bir kliklə yenidən sifariş etmək üçün sifarişlər səhifəsindən istifadə et.</p>
            <Link to="/orders" className="surv-btn-ghost">
              Sifarişləri aç
            </Link>
          </article>
        </div>
      </section>
    </main>
  )
}

export default HelpPage
