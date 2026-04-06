import useScrollReveal from '../../hooks/useScrollReveal'
import { Link } from 'react-router-dom'
import BrandGlyph from '../shared/BrandGlyph'
import { searchTags } from '../../data/homeData'

const tagIconVariants = ['spark', 'leaf', 'drop', 'cube', 'route']

function TagCloudSection() {
  const { sectionRef, isVisible } = useScrollReveal()

  return (
    <section
      ref={sectionRef}
      className={`surv-tags py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-tags__shell">
          <div className="surv-tags__head">
            <span className="surv-tags__eyebrow">Quick Discovery</span>
            <h2>People are also looking for</h2>
            <p>
              Explore live search topics from Surv Store users and jump straight to high-demand products.
            </p>
            <Link to="/shop" className="surv-tags__cta">
              Open full catalog
            </Link>
          </div>

          <div className="surv-tags__panel">
            <div className="surv-tags__panel-head">
              <strong>Trending keywords</strong>
              <span>Updated every hour</span>
            </div>

            <div className="surv-tags__cloud">
              {searchTags.map((tag, index) => (
                <Link
                  key={tag}
                  to="/shop"
                  className={`surv-tags__chip ${index < 3 ? 'is-featured' : ''}`}
                  style={{ '--tag-delay': `${index * 45}ms` }}
                >
                  <span className="surv-tags__chip-icon" aria-hidden="true">
                    <BrandGlyph variant={tagIconVariants[index % tagIconVariants.length]} />
                  </span>
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TagCloudSection
