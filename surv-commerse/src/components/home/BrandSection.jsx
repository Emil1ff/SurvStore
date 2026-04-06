import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { brands } from '../../data/homeData'

function BrandSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const hasUserScrolledRef = useRef(false)
  const isSectionIntersectingRef = useRef(false)

  useEffect(() => {
    const element = sectionRef.current

    if (!element) {
      return undefined
    }

    const triggerVisibility = () => {
      setIsVisible(true)
      observer.unobserve(element)
      window.removeEventListener('scroll', handleFirstScroll)
    }

    const handleFirstScroll = () => {
      hasUserScrolledRef.current = true

      if (isSectionIntersectingRef.current) {
        triggerVisibility()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        isSectionIntersectingRef.current = entry.isIntersecting

        if (entry.isIntersecting && hasUserScrolledRef.current) {
          triggerVisibility()
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -12% 0px',
      }
    )

    observer.observe(element)
    window.addEventListener('scroll', handleFirstScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleFirstScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`surv-brand py-5 overflow-hidden ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-brand__head">
          <div className="surv-brand__title-wrap">
            <span className="surv-brand__eyebrow">Curated Partners</span>
            <h2 className="surv-brand__title">Newly Arrived Brands</h2>
            <p className="surv-brand__subtitle">
              Explore standout labels with quality scores and handpicked catalog highlights.
            </p>
          </div>

          <div className="surv-brand__controls">
            <a href="#" className="surv-brand__view-all">
              Browse all brands
            </a>
            <div className="surv-brand__nav">
              <button className="brand-carousel-prev" aria-label="Previous brands">
                ❮
              </button>
              <button className="brand-carousel-next" aria-label="Next brands">
                ❯
              </button>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          className="brand-carousel surv-brand__carousel"
          navigation={{
            nextEl: '.brand-carousel-next',
            prevEl: '.brand-carousel-prev',
          }}
          speed={560}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1.1 },
            576: { slidesPerView: 1.7 },
            768: { slidesPerView: 2.2 },
            991: { slidesPerView: 3.05 },
            1400: { slidesPerView: 3.6 },
          }}
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={brand.id}>
              <article className="surv-brand__card" style={{ '--brand-delay': `${index * 90}ms` }}>
                <span className="surv-brand__badge">{brand.badge}</span>

                <div className="surv-brand__media">
                  <img src={brand.image} alt={brand.title} />
                </div>

                <div className="surv-brand__meta-row">
                  <span>{brand.label}</span>
                  <span>★ {brand.rating.toFixed(1)}</span>
                </div>

                <h3>{brand.title}</h3>
                <p>{brand.description}</p>

                <div className="surv-brand__foot">
                  <span>{brand.items}</span>
                  <a href="#">View brand →</a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default BrandSection
