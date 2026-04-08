import useScrollReveal from '../../hooks/useScrollReveal'

const rowOne = [
  { src: '/images/post-thumb-1.jpg', alt: 'Gözəllik rutini', size: 'is-wide' },
  { src: '/images/product-thumb-11.jpg', alt: 'Təmir emalatxanası', size: 'is-wide' },
  { src: '/images/product-thumb-12.jpg', alt: 'İş masası', size: 'is-wide' },
  { src: '/images/post-thumb-2.jpg', alt: 'Kitablar və əlifba blokları', size: 'is-wide' },
]

const rowTwo = [
  { src: '/images/product-thumb-12.jpg', alt: 'İş alətləri', size: 'is-medium' },
  { src: '/images/post-thumb-2.jpg', alt: 'Alma və kitablar', size: 'is-medium' },
  { src: '/images/product-thumb-13.jpg', alt: 'Dırnaq xidməti masası', size: 'is-medium' },
  { src: '/images/banner-image-2.jpg', alt: 'Sürətli çatdırılma kuryeri', size: 'is-medium' },
  { src: '/images/product-thumb-14.jpg', alt: 'Əl baxımı xidməti', size: 'is-medium' },
]

function InfiniteGallerySection() {
  const { sectionRef, isVisible } = useScrollReveal()

  const renderRow = (items, className) => (
    <div className={`surv-gallery__marquee ${className}`} aria-hidden="true">
      <div className="surv-gallery__track">
        {[...items, ...items].map((item, index) => (
          <figure key={`${item.src}-${index}`} className={`surv-gallery__card ${item.size}`}>
            <img src={item.src} alt={item.alt} draggable="false" />
          </figure>
        ))}
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} className={`surv-gallery py-5 ${isVisible ? 'is-visible' : ''}`}>
      <div className="container-fluid">
        <div className="surv-gallery__head">
          <span className="surv-gallery__eyebrow">Vizual axın</span>
          <h2>Canlı ilham divarı</h2>
          <p>Həmişə hərəkətdə, həmişə yenilənən və istifadəçi müdaxiləsi olmadan işləyən təqdimat.</p>
        </div>
      </div>

      <div className="surv-gallery__rails" role="presentation">
        {renderRow(rowOne, 'surv-gallery__marquee--forward')}
        {renderRow(rowTwo, 'surv-gallery__marquee--reverse')}
      </div>
    </section>
  )
}

export default InfiniteGallerySection
