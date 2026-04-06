import useScrollReveal from '../../hooks/useScrollReveal'
import { Link } from 'react-router-dom'
import BrandGlyph from '../shared/BrandGlyph'
import { serviceHighlights } from '../../data/homeData'

const serviceIconVariants = ['route', 'shield', 'verify', 'wallet', 'gift', 'clock']

function ServiceHighlightsSection() {
  const { sectionRef, isVisible } = useScrollReveal()

  return (
    <section
      ref={sectionRef}
      className={`surv-services py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-services__shell">
          <div className="surv-services__head">
            <span className="surv-services__eyebrow">Why Surv Store</span>
            <h2>Premium Service Promise</h2>
            <p>
              Every order is protected by responsive support, smart logistics, and quality-first fulfillment.
            </p>

            <div className="surv-services__highlights">
              <span>24/7 support desk</span>
              <span>Real-time order tracking</span>
              <span>Fast refund handling</span>
            </div>

            <Link to="/account" className="surv-services__cta">
              Manage your service preferences
            </Link>
          </div>

          <div className="surv-services__grid">
            {serviceHighlights.map((item, index) => (
              <article key={item.id} className="surv-services__card" style={{ '--service-delay': `${index * 70}ms` }}>
                <div className="surv-services__card-top">
                  <div className="surv-services__icon" aria-hidden="true">
                    <BrandGlyph variant={serviceIconVariants[index % serviceIconVariants.length]} />
                  </div>
                  <span className="surv-services__order">0{index + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceHighlightsSection
