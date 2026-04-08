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
              Sürətli çatdırılma, etibarlı tədarük və üzvlərə özəl həftəlik təkliflərlə seçilmiş ərzaq təcrübəsi.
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
              <span>Təhlükəsiz ödəniş</span>
              <span>Təzə məhsul zəmanəti</span>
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
            <span className="surv-footer__eyebrow">Yeniliklərdən xəbərdar ol</span>
            <h5>Həftəlik yenilikləri və özəl endirimləri qaçırma</h5>
            <p>Bülletenimizə abunə olun və kampaniyaları hamıdan əvvəl əldə edin.</p>

            <form className="surv-footer__form" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="E-poçt ünvanı" aria-label="E-poçt ünvanı" />
              <button type="submit">Abunə ol</button>
            </form>

            <small>Abunə olmaqla Surv Store-dan marketinq e-poçtları almağa razılıq verirsiniz.</small>
          </div>
        </div>

        <div className="surv-footer__bottom">
          <p>Copyright 2026 Surv Store. Bütün hüquqlar qorunur.</p>
          <p>Surv Store müasir ərzaq alış-verişi üçün premium ticarət təcrübəsi təqdim edir.</p>
          <p>Desktop və mobil üçün rahat, sürətli və premium alış-veriş axını üçün hazırlanıb.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
