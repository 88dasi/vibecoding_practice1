import Box from '@mui/material/Box';
import { HeroSection } from '../sections/HeroSection';
import { ProductShowcase } from '../sections/ProductShowcase';
import { BrandValueSection } from '../sections/BrandValueSection';
import { content } from '../data/content';
import { products } from '../data/products';

/**
 * LandingPage 페이지
 *
 * HeroSection, BrandValueSection, ProductShowcase를 순서대로 배치한 랜딩 페이지.
 * content.js와 products.js 데이터를 사용한다.
 *
 * 동작 방식:
 * 1. HeroSection: 히어로 섹션 (비디오 배경, 타이틀 오버레이)
 * 2. BrandValueSection: 브랜드 가치 섹션 (가치 카드 그리드)
 * 3. ProductShowcase: 제품 쇼케이스 섹션 (제품 그리드, 타임라인 슬라이더)
 *
 * Props:
 * 이 컴포넌트는 props를 받지 않고 content.js와 products.js 데이터를 직접 사용합니다.
 *
 * Example usage:
 * <LandingPage />
 */
export function LandingPage() {
  return (
    <Box>
      {/* 히어로 섹션 */}
      <HeroSection
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        video1={content.hero.videos.row1Col1}
        video2={content.hero.videos.row1Col2}
        minHeight="70vh"
      />

      {/* 브랜드 가치 섹션 */}
      <BrandValueSection
        features={content.brandValue.features}
        gridSpacing={0}
      />

      {/* 제품 쇼케이스 섹션 */}
      <ProductShowcase
        sectionTitle={content.products.sectionTitle}
        sectionSubtitle={content.products.sectionSubtitle}
        productList={products}
        gridSpacing={3}
        showTimelineLabel={false}
      />
    </Box>
  );
}
