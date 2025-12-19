import { BrandValueCard } from '../../../components/card/BrandValueCard';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { content } from '../../../data/content';

export default {
  title: 'Custom Component/BrandValueCard',
  component: BrandValueCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## BrandValueCard

CustomCard와 lucide-react 아이콘을 조합한 브랜드 가치 카드.

### 용도
- 브랜드 가치 섹션
- 기능 소개 카드
- 서비스 특징 나열
        `,
      },
    },
  },
  argTypes: {
    icon: {
      control: 'select',
      options: ['CircleDot', 'Repeat', 'Activity'],
      description: '아이콘 이름',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'CircleDot' },
      },
    },
    title: {
      control: 'text',
      description: '카드 제목',
      table: {
        type: { summary: 'string' },
      },
    },
    description: {
      control: 'text',
      description: '간략 설명',
      table: {
        type: { summary: 'string' },
      },
    },
    detailedDescription: {
      control: 'text',
      description: '상세 설명',
      table: {
        type: { summary: 'string' },
      },
    },
    onClick: {
      action: 'card clicked',
      description: '카드 클릭 이벤트',
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  render: (args) => (
    <Box sx={{ width: '100%', maxWidth: 400 }}>
      <BrandValueCard {...args} />
    </Box>
  ),
  args: {
    icon: 'CircleDot',
    title: '환경 반응형 라이팅',
    description: '시간과 환경에 따라 자동으로 조도와 색온도를 조절합니다.',
    detailedDescription: '하루의 리듬을 따라 빛의 강도와 색온도를 부드럽게 조율하여, 눈의 피로를 줄이고 공간의 분위기를 최적화합니다.',
  },
};

/**
 * 모든 브랜드 가치 카드 (content.js 데이터 사용)
 */
export const AllFeatures = {
  render: () => (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 1200 }}>
      {content.brandValue.features.map((feature) => (
        <Box key={feature.id} sx={{ maxWidth: 400 }}>
          <BrandValueCard
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            detailedDescription={feature.detailedDescription}
          />
        </Box>
      ))}
    </Stack>
  ),
};

/**
 * 인터랙티브 (클릭 가능)
 */
export const Interactive = {
  render: () => {
    const handleClick = (title) => {
      alert(`Clicked: ${title}`);
    };

    return (
      <Stack spacing={3} sx={{ width: '100%', maxWidth: 1200 }}>
        {content.brandValue.features.map((feature) => (
          <Box key={feature.id} sx={{ maxWidth: 400 }}>
            <BrandValueCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              detailedDescription={feature.detailedDescription}
              onClick={() => handleClick(feature.title)}
            />
          </Box>
        ))}
      </Stack>
    );
  },
};
