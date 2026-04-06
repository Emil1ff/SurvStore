import { useState } from 'react'

function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('signin')

  if (!isOpen) {
    return null
  }

  return (
    <div className="surv-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="surv-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Account authentication"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="surv-modal__close" onClick={onClose} aria-label="Close modal">
          x
        </button>

        <div className="surv-auth__switch">
          <button
            type="button"
            className={mode === 'signin' ? 'is-active' : ''}
            onClick={() => setMode('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'is-active' : ''}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        <h3>{mode === 'signin' ? 'Welcome back to Surv Store' : 'Create your Surv Store account'}</h3>

        <form className="surv-auth__form" onSubmit={(event) => event.preventDefault()}>
          {mode === 'register' && <input type="text" placeholder="Full name" />}
          <input type="email" placeholder="Email address" />
          <input type="password" placeholder="Password" />
          {mode === 'register' && <input type="password" placeholder="Repeat password" />}

          <button type="submit" className="surv-btn-main">
            {mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
