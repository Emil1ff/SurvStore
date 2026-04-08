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
            <img src="/images/phone.svg" alt="Surv Store mobil tətbiqi" className="img-fluid" />
          </div>

          <div className="surv-app__content">
            <span className="surv-app__eyebrow">Mobil təcrübə</span>
            <h2>Surv Store tətbiqi ilə daha sürətli alış et</h2>
            <p>
              Alış-veriş siyahısını saxla, bir toxunuşla yenidən sifariş ver, çatdırılmanı canlı izlə və tətbiqə özəl həftəlik təkliflər qazan.
            </p>

            <div className="surv-app__stats">
              <span>4.9 tətbiq reytinqi</span>
              <span>500 min+ yükləmə</span>
              <span>Dərhal yenidən sifariş</span>
            </div>

            <div className="surv-app__stores">
              <img src="/images/app-store.jpg" alt="App Store-dan yüklə" />
              <img src="/images/google-play.jpg" alt="Google Play-dən yüklə" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppPromoSection
