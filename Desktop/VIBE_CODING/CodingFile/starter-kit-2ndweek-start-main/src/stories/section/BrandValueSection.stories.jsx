import { BrandValueSection } from '../../sections/BrandValueSection';
import Box from '@mui/material/Box';
import { content } from '../../data/content';

export default {
  title: 'Section/BrandValueSection',
  component: BrandValueSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## BrandValueSection

LineGrid와 BrandValueCard를 조합한 브랜드 가치 섹션.

### 용도
- 브랜드 가치 소개 섹션
- 제품 특징 나열 섹션
- 서비스 장점 소개 섹션
        `,
      },
    },
  },
  argTypes: {
    features: {
      control: false,
      description: '브랜드 가치 배열 (기본값: content.brandValue.features)',
      table: {
        type: { summary: 'Array<Feature>' },
        defaultValue: { summary: 'content.brandValue.features (3개)' },
      },
    },
    onCardClick: {
      action: 'card clicked',
      description: '카드 클릭 이벤트',
    },
    gridSpacing: {
      control: { type: 'number', min: 0, max: 8 },
      description: 'Grid 간격 (LineGrid gap)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  render: (args) => (
    <Box sx={{ width: '100%', maxWidth: 1400 }}>
      <BrandValueSection {...args} />
    </Box>
  ),
  args: {
    features: content.brandValue.features,
    gridSpacing: 0,
  },
};

/**
 * 인터랙티브 (클릭 가능)
 */
export const Interactive = {
  render: () => {
    const handleCardClick = (feature) => {
      alert(`Clicked: ${feature.title}\n\n${feature.description}\n\n${feature.detailedDescription}`);
    };

    return (
      <Box sx={{ width: '100%', maxWidth: 1400 }}>
        <BrandValueSection
          features={content.brandValue.features}
          onCardClick={handleCardClick}
          gridSpacing={0}
        />
      </Box>
    );
  },
};

/**
 * Grid 간격 변형
 */
export const WithSpacing = {
  render: () => (
    <Box sx={{ width: '100%', maxWidth: 1400 }}>
      <BrandValueSection
        features={content.brandValue.features}
        gridSpacing={3}
      />
    </Box>
  ),
};
