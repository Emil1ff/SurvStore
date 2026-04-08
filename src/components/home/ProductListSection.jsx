import { useMemo, useState } from 'react'
import { catalogProducts } from '../../data/homeData'
import ProductCard from '../shared/ProductCard'

function ProductListSection({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  const [visibleCount, setVisibleCount] = useState(15)

  const products = useMemo(() => catalogProducts, [])
  const visibleProducts = products.slice(0, visibleCount)
  const hasMore = visibleCount < products.length

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 15, products.length))
  }

  return (
    <section className="surv-feed py-5">
      <div className="container-fluid">
        <div className="surv-feed__head">
          <span className="surv-feed__eyebrow">Məhsullar</span>
          <h2 className="surv-feed__title">Bütün məhsullar</h2>
          {/* <p className="surv-feed__subtitle">Məhsullar siyahı şəklində aşağıya doğru düzülüb.</p> */}
        </div>

        <div className="surv-feed__list">
          {visibleProducts.map((product) => (
            <div key={product.id} className="surv-feed__item">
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

        {hasMore && (
          <div className="surv-feed__actions">
            <button type="button" className="surv-feed__load-more" onClick={handleLoadMore}>
              Daha çox yüklə
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductListSection
