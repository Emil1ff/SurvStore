import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-empty-state">
          <h1>Səhifə tapılmadı</h1>
          <p>Axtardığın səhifə mövcud deyil və ya başqa yerə köçürülüb.</p>
          <Link to="/" className="surv-btn-main">
            Ana səhifəyə qayıt
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFoundPage
