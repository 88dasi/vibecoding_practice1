import Grid from '@mui/material/Grid';
import { ProductCard } from '../components/card/ProductCard';
import { products } from '../data/products';

/**
 * ProductGrid 템플릿
 *
 * Grid와 ProductCard를 조합한 제품 그리드 템플릿.
 * products 배열을 순회하여 반응형 그리드로 제품 카드를 배치한다.
 *
 * 동작 방식:
 * 1. products 배열을 map으로 순회
 * 2. 각 제품마다 ProductCard 생성
 * 3. Grid container/item으로 반응형 레이아웃 구성
 * 4. timeline prop으로 모든 제품의 낮/밤 이미지 동시 제어 가능
 *
 * Props:
 * @param {Array} productList - 제품 배열 [Optional, 기본값: products (전체)]
 * @param {number} timeline - 이미지 블렌딩 타임라인 (0~1) [Optional, 기본값: 0.5]
 * @param {function} onCardClick - 카드 클릭 이벤트 핸들러 [Optional]
 * @param {object} gridSpacing - Grid container spacing [Optional, 기본값: 3]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductGrid
 *   productList={products}
 *   timeline={0.5}
 *   onCardClick={(product) => console.log(product)}
 * />
 */
export function ProductGrid({
  productList = products,
  timeline = 0.5,
  onCardClick,
  gridSpacing = 3,
  sx,
  ...props
}) {
  return (
    <Grid
      container
      spacing={gridSpacing}
      sx={sx}
      {...props}
    >
      {productList.map((product) => (
        <Grid
          key={product.id}
          size={{ xs: 6, sm: 4, md: 3 }}
        >
          <ProductCard
            title={product.title}
            type={product.type}
            lux={product.lux}
            kelvin={product.kelvin}
            images={product.images}
            timeline={timeline}
            onClick={onCardClick ? () => onCardClick(product) : undefined}
          />
        </Grid>
      ))}
    </Grid>
  );
}
