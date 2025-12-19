import { ProductShowcase } from '../../sections/ProductShowcase';
import Box from '@mui/material/Box';
import { content } from '../../data/content';
import { products } from '../../data/products';

export default {
  title: 'Section/ProductShowcase',
  component: ProductShowcase,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ProductShowcase

SectionContainer, ProductGrid, TimelineSlider를 조합한 제품 쇼케이스 섹션.

### 용도
- 랜딩 페이지의 제품 쇼케이스 섹션
- 제품 목록 페이지
- 제품 갤러리 페이지

### 특징
- 섹션 제목과 부제목 표시
- 제품 그리드 레이아웃 (반응형)
- 타임라인 슬라이더로 모든 제품의 낮/밤 이미지 동시 제어
- useTimeline 훅으로 전역 상태 관리
        `,
      },
    },
  },
  argTypes: {
    sectionTitle: {
      control: 'text',
      description: '섹션 제목',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.products.sectionTitle' },
      },
    },
    sectionSubtitle: {
      control: 'text',
      description: '섹션 부제목',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.products.sectionSubtitle' },
      },
    },
    productList: {
      control: false,
      description: '제품 배열 (기본값: 전체 15개 제품)',
      table: {
        type: { summary: 'Array<Product>' },
        defaultValue: { summary: 'products (15개)' },
      },
    },
    onCardClick: {
      action: 'card clicked',
      description: '카드 클릭 이벤트',
    },
    gridSpacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'Grid 간격',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '3' },
      },
    },
    showTimelineLabel: {
      control: 'boolean',
      description: '타임라인 라벨 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  args: {
    sectionTitle: content.products.sectionTitle,
    sectionSubtitle: content.products.sectionSubtitle,
    productList: products,
    gridSpacing: 3,
    showTimelineLabel: true,
  },
};

/**
 * 일부 제품만 표시
 */
export const PartialProducts = {
  render: () => (
    <ProductShowcase
      sectionTitle="Featured Products"
      sectionSubtitle="Explore our top 6 lighting solutions"
      productList={products.slice(0, 6)}
      gridSpacing={3}
    />
  ),
};

/**
 * 인터랙티브 (클릭 가능)
 */
export const Interactive = {
  render: () => {
    const handleCardClick = (product) => {
      alert(`Clicked: ${product.title}\nType: ${product.type}\nLux: ${product.lux} lx\nKelvin: ${product.kelvin} K`);
    };

    return (
      <ProductShowcase
        sectionTitle={content.products.sectionTitle}
        sectionSubtitle={content.products.sectionSubtitle}
        productList={products}
        onCardClick={handleCardClick}
        gridSpacing={3}
      />
    );
  },
};

/**
 * 다양한 Grid 간격
 */
export const GridSpacing = {
  render: () => (
    <Box>
      <ProductShowcase
        sectionTitle="Grid Spacing: 1"
        sectionSubtitle="Tight spacing for compact layout"
        productList={products.slice(0, 4)}
        gridSpacing={1}
      />

      <ProductShowcase
        sectionTitle="Grid Spacing: 5"
        sectionSubtitle="Wide spacing for spacious layout"
        productList={products.slice(0, 4)}
        gridSpacing={5}
      />
    </Box>
  ),
};

/**
 * 타임라인 라벨 없이 표시
 */
export const WithoutTimelineLabel = {
  render: () => (
    <ProductShowcase
      sectionTitle={content.products.sectionTitle}
      sectionSubtitle={content.products.sectionSubtitle}
      productList={products}
      showTimelineLabel={false}
      gridSpacing={3}
    />
  ),
};
