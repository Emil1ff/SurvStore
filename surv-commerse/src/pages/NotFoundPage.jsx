import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-empty-state">
          <h1>Page not found</h1>
          <p>The page you requested does not exist or has been moved.</p>
          <Link to="/" className="surv-btn-main">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFoundPage
