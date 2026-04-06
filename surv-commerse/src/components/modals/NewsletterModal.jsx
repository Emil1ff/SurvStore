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
        aria-label="Newsletter subscription"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="surv-modal__close" onClick={onClose} aria-label="Close modal">
          x
        </button>
        <span className="surv-newsletter__eyebrow">Welcome offer</span>
        <h3>Get 10% off your first Surv Store order</h3>
        <p>Subscribe now and receive your instant code by email.</p>

        <form className="surv-newsletter__form" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Enter your email" aria-label="Email address" />
          <button type="submit" className="surv-btn-main">
            Get coupon
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewsletterModal
