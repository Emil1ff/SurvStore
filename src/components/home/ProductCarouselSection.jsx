import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import ProductCard from '../shared/ProductCard'

const showcaseMeta = {
  'best-selling': {
    eyebrow: 'Yüksək tələb',
    subtitle: 'Bu həftə ən çox alınan məhsullar, yeni sifariş və reytinqə görə sıralanıb.',
  },
  popular: {
    eyebrow: 'Müştəri seçimi',
    subtitle: 'Müştərilərin hazırda müxtəlif kateqoriyalarda səbətə ən çox əlavə etdiyi məhsullar.',
  },
  'just-arrived': {
    eyebrow: 'Yeni gələnlər',
    subtitle: 'Gündəlik ehtiyaclar üçün sürətli kəşf imkanı verən ən son əlavələr.',
  },
}

function ProductCarouselSection({ sectionKey, title, products, onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  const prevClass = `${sectionKey}-prev`
  const nextClass = `${sectionKey}-next`
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const hasUserScrolledRef = useRef(false)
  const isSectionIntersectingRef = useRef(false)

  const meta = showcaseMeta[sectionKey] || {
    eyebrow: 'Seçilmiş',
    subtitle: 'Son kolleksiyamızdan seçilmiş məhsullar.',
  }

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
      className={`surv-showcase py-5 overflow-hidden ${isVisible ? 'is-visible' : ''}`}
      data-showcase={sectionKey}
    >
      <div className="container-fluid">
        <div className="surv-showcase__head">
          <div className="surv-showcase__title-wrap">
            <span className="surv-showcase__eyebrow">{meta.eyebrow}</span>
            <h2 className="surv-showcase__title">{title}</h2>
            <p className="surv-showcase__subtitle">{meta.subtitle}</p>
          </div>

          <div className="surv-showcase__toolbar">
            <a href="#" className="surv-showcase__view-all">
              Bütün məhsullar
            </a>
            <div className="surv-showcase__nav">
              <button className={prevClass} aria-label="Əvvəlki məhsullar">
                ❮
              </button>
              <button className={nextClass} aria-label="Növbəti məhsullar">
                ❯
              </button>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          className="products-carousel surv-showcase__carousel"
          navigation={{
            nextEl: `.${nextClass}`,
            prevEl: `.${prevClass}`,
          }}
          speed={560}
          spaceBetween={18}
          breakpoints={{
            0: { slidesPerView: 1.1 },
            576: { slidesPerView: 1.6 },
            768: { slidesPerView: 2.2 },
            991: { slidesPerView: 3.15 },
            1400: { slidesPerView: 4.2 },
          }}
        >
          {products.map((product, index) => (
            <SwiperSlide
              key={`${sectionKey}-${product.id}`}
              className="surv-showcase__item"
              style={{ '--showcase-delay': `${index * 70}ms` }}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onOpenQuickView={onOpenQuickView}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={Boolean(isWishlisted?.(product.id))}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default ProductCarouselSection
