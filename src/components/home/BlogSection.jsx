import useScrollReveal from '../../hooks/useScrollReveal'
import { blogPosts } from '../../data/homeData'

function BlogSection() {
  const { sectionRef, isVisible } = useScrollReveal()

  return (
    <section
      id="latest-blog"
      ref={sectionRef}
      className={`surv-blog py-5 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-blog__head">
          <div className="surv-blog__title-wrap">
            <span className="surv-blog__eyebrow">Bloq</span>
            <h2 className="surv-blog__title">Son yazılarımız</h2>
            <p className="surv-blog__subtitle">
              Komandamızdan qısa yazılar, praktik mətbəx məsləhətləri və seçilmiş ilham məzmunu.
            </p>
          </div>
          <a href="#" className="surv-blog__view-all">
            Bütün yazıları oxu
          </a>
        </div>

        <div className="surv-blog__grid">
          {blogPosts.map((post, index) => (
            <article key={post.id} className="surv-blog__card" style={{ '--blog-delay': `${index * 110}ms` }}>
              <div className="surv-blog__image-wrap">
                <img src={post.image} alt={post.title} />
              </div>

              <div className="surv-blog__meta">
                <span>Tarix: {post.date}</span>
                <span>Kateqoriya: {post.category}</span>
              </div>

              <h3>
                <a href="#">{post.title}</a>
              </h3>
              <p>{post.excerpt}</p>

              <a href="#" className="surv-blog__cta">
                Oxumağa davam et {'>'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogSection
