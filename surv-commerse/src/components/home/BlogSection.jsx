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
            <span className="surv-blog__eyebrow">Editorial</span>
            <h2 className="surv-blog__title">Our Recent Blog</h2>
            <p className="surv-blog__subtitle">
              Bite-sized stories, practical kitchen tips and curated inspiration from our team.
            </p>
          </div>
          <a href="#" className="surv-blog__view-all">
            Read all articles
          </a>
        </div>

        <div className="surv-blog__grid">
          {blogPosts.map((post, index) => (
            <article key={post.id} className="surv-blog__card" style={{ '--blog-delay': `${index * 110}ms` }}>
              <div className="surv-blog__image-wrap">
                <img src={post.image} alt={post.title} />
              </div>

              <div className="surv-blog__meta">
                <span>Date: {post.date}</span>
                <span>Category: {post.category}</span>
              </div>

              <h3>
                <a href="#">{post.title}</a>
              </h3>
              <p>{post.excerpt}</p>

              <a href="#" className="surv-blog__cta">
                Continue reading {'>'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogSection
