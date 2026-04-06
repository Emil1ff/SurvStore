import useScrollReveal from '../../hooks/useScrollReveal'

function DiscountSection() {
  const { sectionRef, isVisible } = useScrollReveal()

  return (
    <section
      ref={sectionRef}
      className={`surv-discount py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-discount__shell">
          <div className="surv-discount__copy">
            <span className="surv-discount__eyebrow">Members Offer</span>
            <h2>
              Get <span>25% Discount</span> on your first purchase
            </h2>
            <p>
              Join the Surv Store circle to unlock weekly promo drops, faster checkout and exclusive early-access items.
            </p>

            <div className="surv-discount__perks">
              <span>Instant coupon code</span>
              <span>Priority stock alerts</span>
              <span>Member-only bundles</span>
            </div>
          </div>

          <div className="surv-discount__form-wrap">
            <form className="surv-discount__form" onSubmit={(event) => event.preventDefault()}>
              <div className="surv-discount__field">
                <label htmlFor="discountName" className="form-label">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="name"
                  id="discountName"
                  placeholder="Your full name"
                />
              </div>

              <div className="surv-discount__field">
                <label htmlFor="discountEmail" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  name="email"
                  id="discountEmail"
                  placeholder="you@mail.com"
                />
              </div>

              <label className="surv-discount__check" htmlFor="subscribe">
                <input className="form-check-input" type="checkbox" id="subscribe" value="subscribe" />
                Subscribe to weekly insider deals
              </label>

              <button type="submit" className="surv-discount__submit">
                Unlock Discount
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscountSection
