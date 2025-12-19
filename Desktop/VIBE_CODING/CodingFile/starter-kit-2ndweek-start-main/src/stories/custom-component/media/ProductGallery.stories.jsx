import { useState } from 'react';
import { ProductGallery } from '../../../components/media/ProductGallery';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import dayImage1 from '../../../assets/product/1-1.png';
import nightImage1 from '../../../assets/product/1.png';
import dayImage2 from '../../../assets/product/2-1.png';
import nightImage2 from '../../../assets/product/2.png';
import dayImage3 from '../../../assets/product/3-1.png';
import nightImage3 from '../../../assets/product/3.png';

export default {
  title: 'Custom Component/ProductGallery',
  component: ProductGallery,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## ProductGallery

TimeBlendImage를 사용한 제품 이미지 갤러리.

### 용도
- 제품 상세 페이지의 이미지 갤러리
- 메인 이미지 + 썸네일 스트립 UI
- 낮/밤 이미지 블렌딩 지원

### 특징
- 메인 이미지와 썸네일 스트립
- 좌우 화살표 네비게이션
- 페이지네이션 인디케이터
- timeline 값으로 모든 이미지 동시 블렌딩
        `,
      },
    },
  },
  argTypes: {
    images: {
      control: false,
      description: '이미지 배열 [[dayImg1, nightImg1], [dayImg2, nightImg2], ...]',
      table: {
        type: { summary: 'Array<Array<string>>' },
      },
    },
    timeline: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '이미지 블렌딩 타임라인 (0: 낮, 1: 밤)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0.5' },
      },
    },
    initialIndex: {
      control: { type: 'number', min: 0 },
      description: '초기 이미지 인덱스',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    aspectRatio: {
      control: 'text',
      description: '메인 이미지 종횡비',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '4/3' },
      },
    },
    showThumbnails: {
      control: 'boolean',
      description: '썸네일 스트립 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    showArrows: {
      control: 'boolean',
      description: '화살표 버튼 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    showIndicator: {
      control: 'boolean',
      description: '페이지네이션 인디케이터 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
};

const sampleImages = [
  [dayImage1, nightImage1],
  [dayImage2, nightImage2],
  [dayImage3, nightImage3],
];

/**
 * 기본 사용 예시
 */
export const Docs = {
  render: (args) => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <ProductGallery {...args} />
    </Box>
  ),
  args: {
    images: sampleImages,
    timeline: 0.5,
    initialIndex: 0,
    aspectRatio: '4/3',
    showThumbnails: true,
    showArrows: true,
    showIndicator: true,
  },
};

/**
 * 타임라인 슬라이더와 연동
 */
const WithSliderComponent = () => {
  const [timeline, setTimeline] = useState(0.5);

  return (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <Stack spacing={3}>
        {/* 갤러리 */}
        <ProductGallery
          images={sampleImages}
          timeline={timeline}
          aspectRatio="4/3"
        />

        {/* 타임라인 슬라이더 */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Timeline: {timeline.toFixed(2)} - 모든 이미지 동시 제어
          </Typography>
          <Slider
            value={timeline}
            onChange={(_, value) => setTimeline(value)}
            min={0}
            max={1}
            step={0.01}
            marks={[
              { value: 0, label: 'Day' },
              { value: 0.5, label: 'Blend' },
              { value: 1, label: 'Night' },
            ]}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export const WithSlider = {
  render: () => <WithSliderComponent />,
};

/**
 * 썸네일 없이 표시
 */
export const WithoutThumbnails = {
  render: () => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <ProductGallery
        images={sampleImages}
        timeline={0.5}
        showThumbnails={false}
        aspectRatio="4/3"
      />
    </Box>
  ),
};

/**
 * 화살표 없이 표시
 */
export const WithoutArrows = {
  render: () => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <ProductGallery
        images={sampleImages}
        timeline={0.5}
        showArrows={false}
        aspectRatio="4/3"
      />
    </Box>
  ),
};

/**
 * 인디케이터 없이 표시
 */
export const WithoutIndicator = {
  render: () => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <ProductGallery
        images={sampleImages}
        timeline={0.5}
        showIndicator={false}
        aspectRatio="4/3"
      />
    </Box>
  ),
};

/**
 * 다양한 종횡비
 */
export const AspectRatios = {
  render: () => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={{ width: '100%', maxWidth: 800 }}>
        <Stack spacing={4}>
          {/* 4/3 */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              4/3 (기본값)
            </Typography>
            <ProductGallery
              images={sampleImages}
              timeline={timeline}
              aspectRatio="4/3"
            />
          </Box>

          {/* 16/9 */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              16/9
            </Typography>
            <ProductGallery
              images={sampleImages}
              timeline={timeline}
              aspectRatio="16/9"
            />
          </Box>

          {/* 1/1 */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              1/1 (정사각형)
            </Typography>
            <ProductGallery
              images={sampleImages}
              timeline={timeline}
              aspectRatio="1/1"
            />
          </Box>

          {/* 타임라인 슬라이더 */}
          <Box sx={{ mt: 4, px: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Timeline: {timeline.toFixed(2)}
            </Typography>
            <Slider
              value={timeline}
              onChange={(_, value) => setTimeline(value)}
              min={0}
              max={1}
              step={0.01}
            />
          </Box>
        </Stack>
      </Box>
    );
  },
};
