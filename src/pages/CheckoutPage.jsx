import { Link } from 'react-router-dom'
import { useState } from 'react'

function isLuhnValid(cardNumber) {
  const digits = cardNumber.replace(/\D/g, '')

  if (digits.length < 13 || digits.length > 19) {
    return false
  }

  let checksum = 0
  let shouldDouble = false

  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index])

    if (shouldDouble) {
      digit *= 2

      if (digit > 9) {
        digit -= 9
      }
    }

    checksum += digit
    shouldDouble = !shouldDouble
  }

  return checksum % 10 === 0
}

function validateCheckoutDraft(draft) {
  const nextErrors = {}

  if (!draft.fullName.trim() || draft.fullName.trim().length < 3) {
    nextErrors.fullName = 'Ad və soyadı daxil et (minimum 3 simvol).'
  }

  const phoneDigits = draft.phone.replace(/\D/g, '')

  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    nextErrors.phone = 'Düzgün telefon nömrəsi daxil et.'
  }

  if (!draft.address.trim() || draft.address.trim().length < 8) {
    nextErrors.address = 'Ünvan ən azı 8 simvol olmalıdır.'
  }

  if (!draft.city.trim() || !/^\p{L}[\p{L}\s-]{1,}$/u.test(draft.city.trim())) {
    nextErrors.city = 'Düzgün şəhər adı daxil et.'
  }

  if (!/^[a-zA-Z0-9-]{3,10}$/.test(draft.zip.trim())) {
    nextErrors.zip = 'Düzgün poçt indeksi daxil et.'
  }

  if (!isLuhnValid(draft.cardNumber)) {
    nextErrors.cardNumber = 'Düzgün kart nömrəsi daxil et.'
  }

  const expiryMatch = draft.expiry.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/)

  if (!expiryMatch) {
    nextErrors.expiry = 'AA/İİ formatından istifadə et.'
  } else {
    const month = Number(expiryMatch[1])
    const year = Number(expiryMatch[2]) + 2000
    const now = new Date()
    const expiryDate = new Date(year, month)

    if (expiryDate <= now) {
      nextErrors.expiry = 'Kartın son istifadə tarixi keçib.'
    }
  }

  if (!/^\d{3,4}$/.test(draft.cvv.trim())) {
    nextErrors.cvv = 'CVV 3 və ya 4 rəqəm olmalıdır.'
  }

  return nextErrors
}

function CheckoutPage({ cartItems, subtotal, onOpenAuth, draft, onDraftChange, onPlaceOrder }) {
  const [errors, setErrors] = useState({})

  const updateDraft = (field, value) => {
    onDraftChange((prev) => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Təhlükəsiz ödəniş</span>
          <h1>Ödəniş</h1>
          <p>Surv Store sifarişini tamamlamaq üçün çatdırılma və ödəniş məlumatlarını daxil et.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="surv-empty-state">
            <h2>Ödəniş üçün məhsul yoxdur</h2>
            <p>Əvvəl səbətə məhsul əlavə et, sonra ödənişi tamamlamaq üçün buraya qayıt.</p>
            <Link to="/shop" className="surv-btn-main">
              Məhsullara bax
            </Link>
          </div>
        ) : (
          <div className="surv-checkout-layout">
            <form
              className="surv-checkout-form"
              onSubmit={(event) => {
                event.preventDefault()
                const nextErrors = validateCheckoutDraft(draft)
                setErrors(nextErrors)

                if (Object.keys(nextErrors).length > 0) {
                  return
                }

                onPlaceOrder()
              }}
            >
              <h3>Çatdırılma məlumatları</h3>
              <div className="surv-checkout-grid">
                <label>
                  Ad və soyad
                  <input
                    type="text"
                    placeholder="Ad və soyad"
                    className={errors.fullName ? 'is-invalid' : ''}
                    value={draft.fullName}
                    onChange={(event) => updateDraft('fullName', event.target.value)}
                  />
                  {errors.fullName && <small className="surv-field-error">{errors.fullName}</small>}
                </label>
                <label>
                  Telefon
                  <input
                    type="tel"
                    placeholder="+994 xx xxx xx xx"
                    className={errors.phone ? 'is-invalid' : ''}
                    value={draft.phone}
                    onChange={(event) => updateDraft('phone', event.target.value)}
                  />
                  {errors.phone && <small className="surv-field-error">{errors.phone}</small>}
                </label>
                <label className="is-wide">
                  Ünvan
                  <input
                    type="text"
                    placeholder="Küçə, bina, mənzil"
                    className={errors.address ? 'is-invalid' : ''}
                    value={draft.address}
                    onChange={(event) => updateDraft('address', event.target.value)}
                  />
                  {errors.address && <small className="surv-field-error">{errors.address}</small>}
                </label>
                <label>
                  Şəhər
                  <input
                    type="text"
                    placeholder="Bakı"
                    className={errors.city ? 'is-invalid' : ''}
                    value={draft.city}
                    onChange={(event) => updateDraft('city', event.target.value)}
                  />
                  {errors.city && <small className="surv-field-error">{errors.city}</small>}
                </label>
                <label>
                  Poçt indeksi
                  <input
                    type="text"
                    placeholder="AZ1000"
                    className={errors.zip ? 'is-invalid' : ''}
                    value={draft.zip}
                    onChange={(event) => updateDraft('zip', event.target.value)}
                  />
                  {errors.zip && <small className="surv-field-error">{errors.zip}</small>}
                </label>
              </div>

              <h3>Ödəniş</h3>
              <div className="surv-checkout-grid">
                <label>
                  Kart nömrəsi
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    className={errors.cardNumber ? 'is-invalid' : ''}
                    value={draft.cardNumber}
                    onChange={(event) => updateDraft('cardNumber', event.target.value)}
                  />
                  {errors.cardNumber && <small className="surv-field-error">{errors.cardNumber}</small>}
                </label>
                <label>
                  Son istifadə
                  <input
                    type="text"
                    placeholder="AA/İİ"
                    className={errors.expiry ? 'is-invalid' : ''}
                    value={draft.expiry}
                    onChange={(event) => updateDraft('expiry', event.target.value)}
                  />
                  {errors.expiry && <small className="surv-field-error">{errors.expiry}</small>}
                </label>
                <label>
                  CVV
                  <input
                    type="text"
                    placeholder="123"
                    className={errors.cvv ? 'is-invalid' : ''}
                    value={draft.cvv}
                    onChange={(event) => updateDraft('cvv', event.target.value)}
                  />
                  {errors.cvv && <small className="surv-field-error">{errors.cvv}</small>}
                </label>
              </div>

              <button type="submit" className="surv-btn-main">
                Sifarişi təsdiqlə
              </button>
              <button type="button" className="surv-btn-ghost" onClick={onOpenAuth}>
                Daha sürətli ödəniş üçün daxil ol
              </button>
            </form>

            <aside className="surv-checkout-summary">
              <h3>Sifariş xülasəsi</h3>
              <ul>
                {cartItems.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <strong>${item.lineTotal.toFixed(2)}</strong>
                  </li>
                ))}
              </ul>
              <div className="surv-checkout-summary__total">
                <span>Yekun</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}

export default CheckoutPage
