import useScrollReveal from '../../hooks/useScrollReveal'

const rowOne = [
  { src: '/images/post-thumb-1.jpg', alt: 'Beauty routine', size: 'is-wide' },
  { src: '/images/product-thumb-11.jpg', alt: 'Repair workshop', size: 'is-wide' },
  { src: '/images/product-thumb-12.jpg', alt: 'Workspace desk', size: 'is-wide' },
  { src: '/images/post-thumb-2.jpg', alt: 'Books and alphabet blocks', size: 'is-wide' },
]

const rowTwo = [
  { src: '/images/product-thumb-12.jpg', alt: 'Workspace tools', size: 'is-medium' },
  { src: '/images/post-thumb-2.jpg', alt: 'Apple and books', size: 'is-medium' },
  { src: '/images/product-thumb-13.jpg', alt: 'Nail service table', size: 'is-medium' },
  { src: '/images/banner-image-2.jpg', alt: 'Fast delivery rider', size: 'is-medium' },
  { src: '/images/product-thumb-14.jpg', alt: 'Hands detail service', size: 'is-medium' },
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
          <span className="surv-gallery__eyebrow">Visual Stream</span>
          <h2>Live Inspiration Wall</h2>
          <p>Always moving, always fresh, and fully automated with no user interaction.</p>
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
