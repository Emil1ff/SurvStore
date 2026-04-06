import AppPromoSection from '../components/home/AppPromoSection'
import BlogSection from '../components/home/BlogSection'
import BrandSection from '../components/home/BrandSection'
import CategorySection from '../components/home/CategorySection'
import DiscountSection from '../components/home/DiscountSection'
import HeroSection from '../components/home/HeroSection'
import InfiniteGallerySection from '../components/home/InfiniteGallerySection'
import ProductCarouselSection from '../components/home/ProductCarouselSection'
import ProductTabsSection from '../components/home/ProductTabsSection'
import PromoBannersSection from '../components/home/PromoBannersSection'
import ServiceHighlightsSection from '../components/home/ServiceHighlightsSection'
import TagCloudSection from '../components/home/TagCloudSection'
import {
  bestSellingProducts,
  justArrivedProducts,
  popularProducts,
} from '../data/homeData'

function HomePage({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  return (
    <main className="surv-home">
      <HeroSection />
      <CategorySection />
      <BrandSection />
      <ProductTabsSection
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <PromoBannersSection />
      <ProductCarouselSection
        sectionKey="best-selling"
        title="Best selling products"
        products={bestSellingProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <DiscountSection />
      <ProductCarouselSection
        sectionKey="popular"
        title="Most popular products"
        products={popularProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <ProductCarouselSection
        sectionKey="just-arrived"
        title="Just arrived"
        products={justArrivedProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <BlogSection />
      <InfiniteGallerySection />
      <AppPromoSection />
      <TagCloudSection />
      <ServiceHighlightsSection />
    </main>
  )
}

export default HomePage
