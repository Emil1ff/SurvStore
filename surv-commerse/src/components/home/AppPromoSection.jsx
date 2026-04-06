import useScrollReveal from '../../hooks/useScrollReveal'

function AppPromoSection() {
  const { sectionRef, isVisible } = useScrollReveal()

  return (
    <section
      ref={sectionRef}
      className={`surv-app ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-app__shell">
          <div className="surv-app__device">
            <div className="surv-app__device-glow" aria-hidden="true"></div>
            <img src="/images/phone.svg" alt="Surv Store mobile app" className="img-fluid" />
          </div>

          <div className="surv-app__content">
            <span className="surv-app__eyebrow">Mobile Experience</span>
            <h2>Shop faster with Surv Store App</h2>
            <p>
              Save shopping lists, reorder in one tap, track deliveries live and unlock app-only drops every week.
            </p>

            <div className="surv-app__stats">
              <span>4.9 app rating</span>
              <span>500k+ installs</span>
              <span>Instant reorder</span>
            </div>

            <div className="surv-app__stores">
              <img src="/images/app-store.jpg" alt="Download on App Store" />
              <img src="/images/google-play.jpg" alt="Get it on Google Play" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppPromoSection
