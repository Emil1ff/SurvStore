import { footerMenus } from '../../data/homeData'
import useScrollReveal from '../../hooks/useScrollReveal'

function Footer() {
  const { sectionRef, isVisible } = useScrollReveal({ threshold: 0.08, rootMargin: '0px 0px -8% 0px' })

  return (
    <footer
      ref={sectionRef}
      className={`surv-footer pt-5 pb-4 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container-fluid">
        <div className="surv-footer__shell">
          <div className="surv-footer__brand">
            <span className="surv-footer__brandmark">Surv Store</span>
            <p>
              Curated grocery experience with faster delivery, trusted sourcing, and member-only weekly offers.
            </p>

            <ul className="surv-footer__social list-unstyled">
              <li>
                <a href="#" aria-label="Facebook">
                  FB
                </a>
              </li>
              <li>
                <a href="#" aria-label="X">
                  X
                </a>
              </li>
              <li>
                <a href="#" aria-label="YouTube">
                  YT
                </a>
              </li>
              <li>
                <a href="#" aria-label="Instagram">
                  IG
                </a>
              </li>
            </ul>

            <div className="surv-footer__trust">
              <span>Secure checkout</span>
              <span>Fresh-stock promise</span>
            </div>
          </div>

          <div className="surv-footer__menus">
            {footerMenus.map((menu) => (
              <div key={menu.id} className="surv-footer__menu">
                <h5>{menu.title}</h5>
                <ul className="list-unstyled">
                  {menu.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="surv-footer__subscribe">
            <span className="surv-footer__eyebrow">Stay Updated</span>
            <h5>Get weekly drops and private deals</h5>
            <p>Subscribe to our newsletter and receive exclusive promos before they go live.</p>

            <form className="surv-footer__form" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>

            <small>By subscribing, you agree to receive marketing emails from Surv Store.</small>
          </div>
        </div>

        <div className="surv-footer__bottom">
          <p>Copyright 2026 Surv Store. All rights reserved.</p>
          <p>Surv Store premium commerce experience for modern grocery shopping.</p>
          <p>Designed for a premium shopping flow on desktop and mobile.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
