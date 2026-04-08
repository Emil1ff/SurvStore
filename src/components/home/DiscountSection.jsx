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
            <span className="surv-discount__eyebrow">Üzv təklifi</span>
            <h2>
              İlk alış-verişində <span>25% endirim</span> qazan
            </h2>
            <p>
              Həftəlik kampaniyalar, sürətli ödəniş və erkən giriş fürsətləri üçün Surv Store ailəsinə qoşul.
            </p>

            <div className="surv-discount__perks">
              <span>Dərhal kupon kodu</span>
              <span>Prioritet stok bildirişləri</span>
              <span>Yalnız üzvlərə özəl paketlər</span>
            </div>
          </div>

          <div className="surv-discount__form-wrap">
            <form className="surv-discount__form" onSubmit={(event) => event.preventDefault()}>
              <div className="surv-discount__field">
                <label htmlFor="discountName" className="form-label">
                  Ad
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="name"
                  id="discountName"
                  placeholder="Ad və soyad"
                />
              </div>

              <div className="surv-discount__field">
                <label htmlFor="discountEmail" className="form-label">
                  E-poçt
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
                Həftəlik özəl endirimlər üçün abunə ol
              </label>

              <button type="submit" className="surv-discount__submit">
                Endirimi aktiv et
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscountSection
