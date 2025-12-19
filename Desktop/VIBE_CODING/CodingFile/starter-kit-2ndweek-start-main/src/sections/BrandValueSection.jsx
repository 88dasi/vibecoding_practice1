import Grid from '@mui/material/Grid';
import LineGrid from '../components/layout/LineGrid';
import { BrandValueCard } from '../components/card/BrandValueCard';
import { content } from '../data/content';

/**
 * BrandValueSection 섹션
 *
 * LineGrid와 Grid, BrandValueCard를 조합한 브랜드 가치 섹션.
 * content.js의 brandValue.features 배열을 순회하여 3개의 브랜드 가치 카드를 배치한다.
 *
 * 동작 방식:
 * 1. LineGrid로 섹션을 감싸 라인 보더 적용
 * 2. Grid container로 반응형 레이아웃 구성
 * 3. brandValue.features 배열을 map으로 순회
 * 4. 각 feature마다 BrandValueCard 생성
 * 5. xs: 12 (모바일 1열), md: 4 (데스크톱 3열) 그리드 배치
 *
 * Props:
 * @param {Array} features - 브랜드 가치 배열 [Optional, 기본값: content.brandValue.features]
 * @param {function} onCardClick - 카드 클릭 이벤트 핸들러 [Optional]
 * @param {number} gridSpacing - Grid container spacing [Optional, 기본값: 0]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandValueSection
 *   features={content.brandValue.features}
 *   onCardClick={(feature) => console.log(feature)}
 * />
 */
export function BrandValueSection({
  features = content.brandValue.features,
  onCardClick,
  gridSpacing = 0,
  sx,
  ...props
}) {
  return (
    <LineGrid
      container
      gap={gridSpacing}
      sx={sx}
      {...props}
    >
      {features.map((feature) => (
        <Grid
          key={feature.id}
          size={{ xs: 12, md: 4 }}
        >
          <BrandValueCard
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            detailedDescription={feature.detailedDescription}
            onClick={onCardClick ? () => onCardClick(feature) : undefined}
          />
        </Grid>
      ))}
    </LineGrid>
  );
}
