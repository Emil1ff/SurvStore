import { useMemo, useState } from 'react'
import ProductCard from '../components/shared/ProductCard'
import { catalogProducts, tabOptions } from '../data/homeData'

function ShopPage({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  const [activeTab, setActiveTab] = useState('all')

  const visibleProducts = useMemo(() => {
    if (activeTab === 'all') {
      return catalogProducts
    }

    return catalogProducts.filter((item) => item.group === activeTab)
  }, [activeTab])

  return (
    <main className="surv-page surv-shop-page py-5">
      <section className="container-fluid">
        <div className="surv-page-head">
          <span className="surv-page-head__eyebrow">Kataloq</span>
          <h1>Məhsulları al</h1>
          <p>Kateqoriya ilə filtrlə, sürətli baxış aç və məhsulları birbaşa səbətə əlavə et.</p>
        </div>

        <div className="surv-shop-toolbar">
          <div className="surv-shop-toolbar__tabs" role="tablist" aria-label="Məhsulları filtrlə">
            {tabOptions.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? 'is-active' : ''}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="surv-shop-toolbar__count">{visibleProducts.length} məhsul</span>
        </div>

        <div className="row g-3">
          {visibleProducts.map((product) => (
            <div key={product.id} className="col-sm-6 col-lg-4 col-xl-3">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onOpenQuickView={onOpenQuickView}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={Boolean(isWishlisted?.(product.id))}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ShopPage
