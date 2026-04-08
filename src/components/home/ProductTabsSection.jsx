import { useEffect, useMemo, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { getProductsByTab, tabOptions } from '../../data/homeData'
import ProductCard from '../shared/ProductCard'

function ProductTabsSection({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  const [activeTab, setActiveTab] = useState('all')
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

  const visibleProducts = useMemo(() => getProductsByTab(activeTab), [activeTab])

  return (
    <section
      ref={sectionRef}
      className={`surv-products py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-products__head">
          <div className="surv-products__title-wrap">
            <span className="surv-products__eyebrow">Ən yaxşı seçimlər</span>
            <h2 className="surv-products__title">Trend məhsullar</h2>
            <p className="surv-products__subtitle">
              Tələbata, təravətə və müştəri seçimlərinə görə yenilənən dinamik məhsullar.
            </p>
          </div>

          <div className="surv-products__toolbar">
            <nav className="surv-products__tabs" aria-label="Məhsul kateqoriyaları">
              {tabOptions.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`surv-products__tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="surv-products__nav">
              <button className="products-tabs-prev" aria-label="Əvvəlki məhsullar">
                ❮
              </button>
              <button className="products-tabs-next" aria-label="Növbəti məhsullar">
                ❯
              </button>
            </div>
          </div>
        </div>

        <Swiper
          key={activeTab}
          modules={[Navigation]}
          className="surv-products__carousel overflow-hidden"
          navigation={{
            nextEl: '.products-tabs-next',
            prevEl: '.products-tabs-prev',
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
          {visibleProducts.map((product, index) => (
            <SwiperSlide
              key={`${activeTab}-${product.id}`}
              className="surv-products__item"
              style={{ '--product-delay': `${index * 70}ms` }}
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

export default ProductTabsSection
