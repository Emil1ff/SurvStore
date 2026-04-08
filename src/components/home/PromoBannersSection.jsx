import { useEffect, useRef, useState } from 'react'
import { promoBanners } from '../../data/homeData'

function PromoBannersSection() {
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
      className={`surv-promo py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-promo__head">
          <div>
            <span className="surv-promo__eyebrow">Ani təkliflər</span>
            <h2 className="surv-promo__title">Qaçırmamalı olduğun mövsümi endirimlər</h2>
          </div>
          <a href="#" className="surv-promo__view-all">
            Bütün təkliflər
          </a>
        </div>

        <div className="surv-promo__grid">
          {promoBanners.map((banner, index) => (
            <article
              key={banner.id}
              className={`surv-promo__card surv-promo__card--${banner.tone}`}
              style={{
                '--promo-delay': `${index * 120}ms`,
                backgroundImage: `url('${banner.image}')`,
              }}
            >
              <span className="surv-promo__offer">{banner.offer}</span>
              <h3>{banner.title}</h3>
              <p>{banner.text}</p>
              <div className="surv-promo__actions">
                <a href="#" className="surv-promo__btn-main">
                  İndi al
                </a>
                <a href="#" className="surv-promo__btn-link">
                  Kolleksiyaya bax →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PromoBannersSection
