import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { heroSlides } from '../../data/homeData'

function HeroSection() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setIsReady(true)
    })

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className={`surv-hero py-4 ${isReady ? 'is-ready' : ''}`}>
      <div className="container-fluid">
        <div className="surv-hero__layout">
          <div className="surv-hero__primary">
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              speed={500}
              className="main-swiper surv-hero__swiper"
            >
              {heroSlides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <article className="surv-hero__slide">
                    <div className="surv-hero__copy">
                      <span className="surv-hero__eyebrow">{slide.category}</span>
                      <h2 className="surv-hero__title">{slide.title}</h2>
                      <p className="surv-hero__desc">{slide.description}</p>

                      <div className="surv-hero__actions">
                        <a href="#" className="btn surv-hero__btn-main">
                          {slide.cta}
                        </a>
                        <a href="#" className="surv-hero__btn-link">
                          Endirimlərə bax
                        </a>
                      </div>

                      <div className="surv-hero__chips">
                        <span>Eyni gün göndəriş</span>
                        <span>Təzə məhsul zəmanəti</span>
                        <span>25 min məmnun müştəri</span>
                      </div>
                    </div>

                    <div className="surv-hero__image-wrap">
                      <div className="surv-hero__image-glow" aria-hidden="true"></div>
                      <img src={slide.image} className="surv-hero__image" alt={slide.title} />
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <aside className="surv-hero__side">
            <article
              className="surv-hero__mini surv-hero__mini--fresh"
              style={{ backgroundImage: "url('/images/ad-image-1.png')" }}
            >
              <span className="surv-hero__mini-offer">20% ENDİRİM</span>
              <h3>Təzə meyvə və tərəvəz</h3>
              <p>Hər gün yerli fermalardan seçilir.</p>
              <a href="#">Kolleksiyanı al →</a>
            </article>

            <article
              className="surv-hero__mini surv-hero__mini--bake"
              style={{ backgroundImage: "url('/images/ad-image-2.png')" }}
            >
              <span className="surv-hero__mini-offer">15% ENDİRİM</span>
              <h3>Bişmiş məhsullar</h3>
              <p>Səhər üçün hazır çörək və şirniyyatlar.</p>
              <a href="#">Kolleksiyanı al →</a>
            </article>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
