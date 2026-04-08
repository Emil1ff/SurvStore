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
        aria-label="Hesab doğrulaması"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="surv-modal__close" onClick={onClose} aria-label="Pəncərəni bağla">
          x
        </button>

        <div className="surv-auth__switch">
          <button
            type="button"
            className={mode === 'signin' ? 'is-active' : ''}
            onClick={() => setMode('signin')}
          >
            Daxil ol
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'is-active' : ''}
            onClick={() => setMode('register')}
          >
            Qeydiyyat
          </button>
        </div>

        <h3>{mode === 'signin' ? 'Surv Store-a yenidən xoş gəldiniz' : 'Surv Store hesabınızı yaradın'}</h3>

        <form className="surv-auth__form" onSubmit={(event) => event.preventDefault()}>
          {mode === 'register' && <input type="text" placeholder="Ad və soyad" />}
          <input type="email" placeholder="E-poçt ünvanı" />
          <input type="password" placeholder="Şifrə" />
          {mode === 'register' && <input type="password" placeholder="Şifrəni təkrarla" />}

          <button type="submit" className="surv-btn-main">
            {mode === 'signin' ? 'Daxil ol' : 'Hesab yarat'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
