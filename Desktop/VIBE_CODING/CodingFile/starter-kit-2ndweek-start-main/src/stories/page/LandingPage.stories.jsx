import { LandingPage } from '../../pages/LandingPage';

export default {
  title: 'Page/LandingPage',
  component: LandingPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## LandingPage

HeroSection, ProductShowcase, BrandValueSection을 조합한 랜딩 페이지.

### 구조
1. **HeroSection**: 히어로 섹션 (비디오 배경, 타이틀 오버레이)
2. **ProductShowcase**: 제품 쇼케이스 섹션 (제품 그리드, 타임라인 슬라이더)
3. **BrandValueSection**: 브랜드 가치 섹션 (가치 카드 그리드)

### 데이터 소스
- content.js: 히어로, 브랜드 가치 텍스트
- products.js: 제품 데이터 (15개)

### 특징
- 완전한 랜딩 페이지 레이아웃
- 스크롤 인터랙션 (HeroSection 비디오 스크러빙)
- 타임라인 슬라이더로 제품 이미지 동시 제어
- 반응형 디자인 (모바일, 태블릿, 데스크톱)
        `,
      },
    },
  },
};

/**
 * 전체 랜딩 페이지
 */
export const Default = {
  render: () => <LandingPage />,
};
