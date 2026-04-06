function AccountPage({ onOpenAuth }) {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Profile</span>
          <h1>Account</h1>
          <p>Manage profile details, orders, addresses, and payment preferences.</p>
        </div>

        <div className="surv-account-cards">
          <article>
            <h3>Sign in</h3>
            <p>Access order history, saved addresses, and faster checkout.</p>
            <button type="button" className="surv-btn-main" onClick={onOpenAuth}>
              Open sign in modal
            </button>
          </article>

          <article>
            <h3>Create account</h3>
            <p>Join Surv Store to unlock personalized offers and tracking alerts.</p>
            <button type="button" className="surv-btn-ghost" onClick={onOpenAuth}>
              Register now
            </button>
          </article>
        </div>
      </section>
    </main>
  )
}

export default AccountPage
