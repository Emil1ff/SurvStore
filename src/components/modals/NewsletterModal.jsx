function NewsletterModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="surv-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="surv-modal surv-newsletter"
        role="dialog"
        aria-modal="true"
        aria-label="Bülleten abunəliyi"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="surv-modal__close" onClick={onClose} aria-label="Pəncərəni bağla">
          x
        </button>
        <span className="surv-newsletter__eyebrow">Xoş gəldin təklifi</span>
        <h3>İlk Surv Store sifarişinizdə 10% endirim qazanın</h3>
        <p>İndi abunə olun və endirim kodunu e-poçtla dərhal əldə edin.</p>

        <form className="surv-newsletter__form" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="E-poçtunuzu daxil edin" aria-label="E-poçt ünvanı" />
          <button type="submit" className="surv-btn-main">
            Kuponu al
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewsletterModal
