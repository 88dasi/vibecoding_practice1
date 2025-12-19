import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SectionContainer } from '../components/container/SectionContainer';
import { TimelineSlider } from '../components/shared/TimelineSlider';
import { ProductFilter } from '../components/shared/ProductFilter';
import { ProductGrid } from '../templates/ProductGrid';
import { useTimeline } from '../hooks/useTimeline';
import { content } from '../data/content';
import { products } from '../data/products';

/**
 * ProductShowcase 섹션
 *
 * SectionContainer와 TimelineSlider, ProductGrid를 조합한 제품 쇼케이스 섹션.
 * content.js의 products.sectionTitle, products.sectionSubtitle을 헤더에 표시하고,
 * products.js의 products 배열을 ProductGrid에 전달한다.
 * useTimeline 훅으로 전역 타임라인 상태를 관리한다.
 *
 * 동작 방식:
 * 1. SectionContainer로 섹션 전체를 감싸 패딩과 최대 너비 적용
 * 2. 상단에 섹션 제목과 부제목 표시
 * 3. ProductGrid로 제품 카드 그리드 배치
 * 4. TimelineSlider로 모든 제품의 낮/밤 이미지 동시 제어
 * 5. useTimeline 훅으로 슬라이더와 그리드 간 상태 공유
 *
 * Props:
 * @param {string} sectionTitle - 섹션 제목 [Optional, 기본값: content.products.sectionTitle]
 * @param {string} sectionSubtitle - 섹션 부제목 [Optional, 기본값: content.products.sectionSubtitle]
 * @param {Array} productList - 제품 배열 [Optional, 기본값: products (전체)]
 * @param {function} onCardClick - 카드 클릭 이벤트 핸들러 [Optional]
 * @param {number} gridSpacing - Grid container spacing [Optional, 기본값: 3]
 * @param {boolean} showTimelineLabel - 타임라인 라벨 표시 여부 [Optional, 기본값: true]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductShowcase
 *   sectionTitle="Product Showcase"
 *   sectionSubtitle="Explore brightness and color temperature changes throughout the day"
 *   productList={products}
 *   onCardClick={(product) => console.log(product)}
 * />
 */
export function ProductShowcase({
  sectionTitle = content.products.sectionTitle,
  sectionSubtitle = content.products.sectionSubtitle,
  productList = products,
  onCardClick,
  gridSpacing = 3,
  showTimelineLabel = true,
  sx,
  ...props
}) {
  const { timeline } = useTimeline();
  const [selectedType, setSelectedType] = useState(null);

  // 필터링된 제품 목록
  const filteredProducts = selectedType
    ? productList.filter((product) => product.type === selectedType)
    : productList;

  return (
    <SectionContainer sx={{ py: 4, ...sx }} {...props}>
      {/* 헤더 */}
      <Stack spacing={1} sx={{ textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          {sectionTitle}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {sectionSubtitle}
        </Typography>
      </Stack>

      {/* 타임라인 슬라이더 */}
      <TimelineSlider showLabel={showTimelineLabel} />

      {/* 필터와 제품 그리드 */}
      <Box sx={{ display: 'flex', gap: 4 }}>
        {/* 왼쪽: 필터 */}
        <Box sx={{ flexShrink: 0 }}>
          <ProductFilter onFilterChange={setSelectedType} />
        </Box>

        {/* 오른쪽: 제품 그리드 */}
        <Box sx={{ flexGrow: 1 }}>
          <ProductGrid
            productList={filteredProducts}
            timeline={timeline}
            onCardClick={onCardClick}
            gridSpacing={gridSpacing}
          />
        </Box>
      </Box>
    </SectionContainer>
  );
}
