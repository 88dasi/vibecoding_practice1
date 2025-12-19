import { ProductCard } from '../../../components/card/ProductCard';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { products } from '../../../data/products';

export default {
  title: 'Custom Component/Card/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductCard

CustomCard와 TimeBlendImage를 조합한 제품 카드 컴포넌트.

### 용도
- 제품 목록 그리드
- 제품 갤러리
- 시간대별 제품 이미지 전환
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '제품 제목',
    },
    type: {
      control: 'text',
      description: '제품 타입',
    },
    lux: {
      control: 'number',
      description: '제품 조도 (lx)',
    },
    kelvin: {
      control: 'number',
      description: '제품 색온도 (K)',
    },
    timeline: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '이미지 블렌딩 타임라인 (0: 낮, 1: 밤)',
    },
    onClick: {
      action: 'clicked',
      description: '카드 클릭 이벤트',
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  render: (args) => (
    <Box sx={ { width: 300, maxWidth: '100%' } }>
      <ProductCard { ...args } />
    </Box>
  ),
  args: {
    title: products[0].title,
    type: products[0].type,
    lux: products[0].lux,
    kelvin: products[0].kelvin,
    images: products[0].images,
    timeline: 0.5,
  },
};

/**
 * 타임라인 슬라이더 인터랙션
 */
export const WithSlider = {
  render: () => {
    const [timeline, setTimeline] = useState(0);
    const product = products[0];

    return (
      <Box sx={ { width: 300, maxWidth: '100%' } }>
        <ProductCard
          title={ product.title }
          type={ product.type }
          lux={ product.lux }
          kelvin={ product.kelvin }
          images={ product.images }
          timeline={ timeline }
        />
        <Box sx={ { mt: 3, px: 2 } }>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            Timeline: { timeline.toFixed(2) }
          </Typography>
          <Slider
            value={ timeline }
            onChange={ (_, value) => setTimeline(value) }
            min={ 0 }
            max={ 1 }
            step={ 0.01 }
            marks={ [
              { value: 0, label: 'Day' },
              { value: 0.5, label: 'Blend' },
              { value: 1, label: 'Night' },
            ] }
            sx={ { width: '100%' } }
          />
        </Box>
      </Box>
    );
  },
};

/**
 * 제품 그리드 (3개)
 */
export const ProductGrid = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={ { width: '100%', maxWidth: 1200 } }>
        <Grid container spacing={ 3 }>
          { products.slice(0, 3).map((product) => (
            <Grid key={ product.id } size={ { xs: 12, sm: 6, md: 4 } }>
              <ProductCard
                title={ product.title }
                type={ product.type }
                lux={ product.lux }
                kelvin={ product.kelvin }
                images={ product.images }
                timeline={ timeline }
              />
            </Grid>
          )) }
        </Grid>
        <Box sx={ { mt: 4, px: 2 } }>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            Timeline: { timeline.toFixed(2) }
          </Typography>
          <Slider
            value={ timeline }
            onChange={ (_, value) => setTimeline(value) }
            min={ 0 }
            max={ 1 }
            step={ 0.01 }
          />
        </Box>
      </Box>
    );
  },
};

/**
 * 전체 제품 목록 (15개)
 */
export const AllProducts = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={ { width: '100%', maxWidth: 1400 } }>
        <Grid container spacing={ 3 }>
          { products.map((product) => (
            <Grid key={ product.id } size={ { xs: 12, sm: 6, md: 4, lg: 3 } }>
              <ProductCard
                title={ product.title }
                type={ product.type }
                lux={ product.lux }
                kelvin={ product.kelvin }
                images={ product.images }
                timeline={ timeline }
              />
            </Grid>
          )) }
        </Grid>
        <Box sx={ { mt: 4, px: 2 } }>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            Timeline: { timeline.toFixed(2) } - 모든 제품 동시 제어
          </Typography>
          <Slider
            value={ timeline }
            onChange={ (_, value) => setTimeline(value) }
            min={ 0 }
            max={ 1 }
            step={ 0.01 }
            marks={ [
              { value: 0, label: 'Day' },
              { value: 0.5, label: 'Blend' },
              { value: 1, label: 'Night' },
            ] }
          />
        </Box>
      </Box>
    );
  },
};

/**
 * 인터랙티브 카드 (클릭 가능)
 */
export const Interactive = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);
    const product = products[0];

    return (
      <Box sx={ { width: 300, maxWidth: '100%' } }>
        <ProductCard
          title={ product.title }
          type={ product.type }
          lux={ product.lux }
          kelvin={ product.kelvin }
          images={ product.images }
          timeline={ timeline }
          onClick={ () => alert(`Clicked: ${product.title}`) }
        />
        <Box sx={ { mt: 3, px: 2 } }>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            Timeline: { timeline.toFixed(2) }
          </Typography>
          <Slider
            value={ timeline }
            onChange={ (_, value) => setTimeline(value) }
            min={ 0 }
            max={ 1 }
            step={ 0.01 }
          />
        </Box>
      </Box>
    );
  },
};
