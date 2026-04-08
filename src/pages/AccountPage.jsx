function AccountPage({ onOpenAuth }) {
  return (
    <main className="surv-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Profil</span>
          <h1>Hesab</h1>
          <p>Profil məlumatlarını, sifarişləri, ünvanları və ödəniş seçimlərini idarə et.</p>
        </div>

        <div className="surv-account-cards">
          <article>
            <h3>Daxil ol</h3>
            <p>Sifariş tarixçənə, saxlanmış ünvanlara və sürətli ödənişə çıxış əldə et.</p>
            <button type="button" className="surv-btn-main" onClick={onOpenAuth}>
              Daxil ol pəncərəsini aç
            </button>
          </article>

          <article>
            <h3>Hesab yarat</h3>
            <p>Fərdiləşdirilmiş təkliflər və izləmə bildirişləri üçün Surv Store-a qoşul.</p>
            <button type="button" className="surv-btn-ghost" onClick={onOpenAuth}>
              İndi qeydiyyatdan keç
            </button>
          </article>
        </div>
      </section>
    </main>
  )
}

export default AccountPage
