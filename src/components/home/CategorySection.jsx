import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { categories } from '../../data/homeData'

function CategorySection() {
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
      className={`surv-category py-5 overflow-hidden ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-category__head">
          <div className="surv-category__title-wrap">
            <span className="surv-category__eyebrow">Discover by Type</span>
            <h2 className="surv-category__title">Shop by Category</h2>
            <p className="surv-category__subtitle">
              Pick your lane and jump into curated groceries, drinks, bakery and more.
            </p>
          </div>

          <div className="surv-category__controls">
            <a href="#" className="surv-category__view-all">
              View all categories
            </a>
            <div className="surv-category__nav">
              <button className="category-carousel-prev" aria-label="Previous categories">
                ❮
              </button>
              <button className="category-carousel-next" aria-label="Next categories">
                ❯
              </button>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          className="category-carousel surv-category__carousel"
          navigation={{
            nextEl: '.category-carousel-next',
            prevEl: '.category-carousel-prev',
          }}
          speed={550}
          spaceBetween={18}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            576: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            991: { slidesPerView: 4.2 },
            1400: { slidesPerView: 5.2 },
          }}
        >
          {categories.map((item, index) => (
            <SwiperSlide key={item.id}>
              <a href="#" className="surv-category__card" style={{ '--category-delay': `${index * 85}ms` }}>
                <span className="surv-category__badge">{item.badge}</span>
                <div className="surv-category__icon-wrap">
                  <img src={item.image} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
                <span className="surv-category__card-cta">Explore →</span>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default CategorySection
