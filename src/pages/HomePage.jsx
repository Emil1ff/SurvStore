import AppPromoSection from '../components/home/AppPromoSection'
import BlogSection from '../components/home/BlogSection'
import BrandSection from '../components/home/BrandSection'
import CategorySection from '../components/home/CategorySection'
import DiscountSection from '../components/home/DiscountSection'
import HeroSection from '../components/home/HeroSection'
import InfiniteGallerySection from '../components/home/InfiniteGallerySection'
import ProductListSection from '../components/home/ProductListSection'
import PromoBannersSection from '../components/home/PromoBannersSection'
import ServiceHighlightsSection from '../components/home/ServiceHighlightsSection'
import TagCloudSection from '../components/home/TagCloudSection'

function HomePage({ onAddToCart, onOpenQuickView, onToggleWishlist, isWishlisted }) {
  return (
    <main className="surv-home">
      <HeroSection />
      <BrandSection />
      <CategorySection />
      {/* <PromoBannersSection /> */}
      {/* <DiscountSection /> */}
      {/*
      <ProductTabsSection
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <ProductCarouselSection
        sectionKey="best-selling"
        title="Ən çox satılan məhsullar"
        products={bestSellingProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <ProductCarouselSection
        sectionKey="popular"
        title="Ən populyar məhsullar"
        products={popularProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <ProductCarouselSection
        sectionKey="just-arrived"
        title="Yeni gələnlər"
        products={justArrivedProducts}
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      */}
      <ProductListSection
        onAddToCart={onAddToCart}
        onOpenQuickView={onOpenQuickView}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />
      <AppPromoSection />
      {/* <BlogSection /> */}
      {/* <InfiniteGallerySection /> */}
      <TagCloudSection />
      <ServiceHighlightsSection />
    </main>
  )
}

export default HomePage
