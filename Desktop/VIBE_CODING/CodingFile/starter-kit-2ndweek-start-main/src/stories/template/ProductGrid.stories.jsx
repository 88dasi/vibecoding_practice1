import { ProductGrid } from '../../templates/ProductGrid';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { products } from '../../data/products';

export default {
  title: 'Template/ProductGrid',
  component: ProductGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## ProductGrid

Grid와 ProductCard를 조합한 제품 그리드 템플릿.

### 용도
- 제품 목록 페이지
- 제품 갤러리
- 제품 카탈로그
        `,
      },
    },
  },
  argTypes: {
    productList: {
      control: false,
      description: '제품 배열 (기본값: 전체 15개 제품)',
      table: {
        type: { summary: 'Array<Product>' },
        defaultValue: { summary: 'products (15개)' },
      },
    },
    timeline: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '모든 제품의 이미지 블렌딩 타임라인 (0: 낮, 1: 밤)',
    },
    gridSpacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'Grid 간격',
    },
    onCardClick: {
      action: 'card clicked',
      description: '카드 클릭 이벤트',
    },
  },
};

/**
 * 기본 사용 예시 - 전체 제품 (15개)
 */
export const Docs = {
  render: (args) => (
    <Box sx={ { width: '100%', maxWidth: 1400 } }>
      <ProductGrid { ...args } />
    </Box>
  ),
  args: {
    productList: products,
    timeline: 0.5,
    gridSpacing: 3,
  },
};

/**
 * 타임라인 슬라이더 인터랙션
 */
export const WithSlider = {
  render: () => {
    const [timeline, setTimeline] = useState(0);

    return (
      <Box sx={ { width: '100%', maxWidth: 1400 } }>
        <ProductGrid
          productList={ products }
          timeline={ timeline }
          gridSpacing={ 3 }
        />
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
            sx={ { width: '100%' } }
          />
        </Box>
      </Box>
    );
  },
};

/**
 * 일부 제품만 표시 (6개)
 */
export const PartialProducts = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={ { width: '100%', maxWidth: 1200 } }>
        <ProductGrid
          productList={ products.slice(0, 6) }
          timeline={ timeline }
          gridSpacing={ 3 }
        />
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
 * 인터랙티브 (클릭 가능)
 */
export const Interactive = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    const handleCardClick = (product) => {
      alert(`Clicked: ${product.title}\nType: ${product.type}\nLux: ${product.lux} lx\nKelvin: ${product.kelvin} K`);
    };

    return (
      <Box sx={ { width: '100%', maxWidth: 1400 } }>
        <ProductGrid
          productList={ products }
          timeline={ timeline }
          onCardClick={ handleCardClick }
          gridSpacing={ 3 }
        />
        <Box sx={ { mt: 4, px: 2 } }>
          <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
            Timeline: { timeline.toFixed(2) } - 카드를 클릭해보세요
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
 * 다양한 Grid 간격
 */
export const GridSpacing = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={ { width: '100%', maxWidth: 1400 } }>
        <Typography variant="h6" sx={ { mb: 2 } }>
          Spacing: 1
        </Typography>
        <ProductGrid
          productList={ products.slice(0, 4) }
          timeline={ timeline }
          gridSpacing={ 1 }
          sx={ { mb: 4 } }
        />

        <Typography variant="h6" sx={ { mb: 2 } }>
          Spacing: 3 (기본값)
        </Typography>
        <ProductGrid
          productList={ products.slice(0, 4) }
          timeline={ timeline }
          gridSpacing={ 3 }
          sx={ { mb: 4 } }
        />

        <Typography variant="h6" sx={ { mb: 2 } }>
          Spacing: 5
        </Typography>
        <ProductGrid
          productList={ products.slice(0, 4) }
          timeline={ timeline }
          gridSpacing={ 5 }
        />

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
