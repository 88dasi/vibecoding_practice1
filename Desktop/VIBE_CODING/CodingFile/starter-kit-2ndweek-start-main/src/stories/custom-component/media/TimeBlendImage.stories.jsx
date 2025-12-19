import { TimeBlendImage } from '../../../components/media/TimeBlendImage';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import dayImage from '../../../assets/product/1-1.png';
import nightImage from '../../../assets/product/2-1.png';

export default {
  title: 'Custom Component/Media/TimeBlendImage',
  component: TimeBlendImage,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## TimeBlendImage

timeline 값(0~1)에 따라 낮/밤 이미지를 opacity 블렌딩하는 컴포넌트.

### 용도
- 시간대별 제품 이미지 전환
- 환경 변화에 따른 비주얼 표현
- 연속적인 이미지 블렌딩 효과
        `,
      },
    },
  },
  argTypes: {
    dayImage: {
      control: 'text',
      description: '낮 이미지 소스 (timeline: 0)',
    },
    nightImage: {
      control: 'text',
      description: '밤 이미지 소스 (timeline: 1)',
    },
    timeline: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: 'timeline 값(0~1)에 따라 opacity를 조절해줘. 0이면 낮 이미지만, 1이면 밤 이미지만 보이게.',
    },
    aspectRatio: {
      control: 'text',
      description: '컨테이너 종횡비',
    },
    objectFit: {
      control: 'select',
      options: ['cover', 'contain', 'fill', 'none', 'scale-down'],
      description: '이미지 맞춤 방식',
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  render: (args) => (
    <Box sx={ { width: 400, maxWidth: '100%' } }>
      <TimeBlendImage { ...args } />
    </Box>
  ),
  args: {
    dayImage,
    nightImage,
    timeline: 0.5,
    aspectRatio: '1/1',
    objectFit: 'cover',
  },
};

/**
 * 타임라인 슬라이더 인터랙션
 */
export const WithSlider = {
  render: (args) => {
    const [timeline, setTimeline] = useState(0);

    return (
      <Box sx={ { width: 600, maxWidth: '100%' } }>
        <TimeBlendImage
          { ...args }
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
  args: {
    dayImage,
    nightImage,
    aspectRatio: '16/9',
    objectFit: 'cover',
  },
};

/**
 * 다양한 종횡비
 */
export const AspectRatios = {
  render: (args) => {
    const [timeline, setTimeline] = useState(0.5);

    return (
      <Box sx={ { width: 800, maxWidth: '100%' } }>
        <Box sx={ { mb: 4 } }>
          <Typography variant="h6" sx={ { mb: 2 } }>
            16:9 (와이드)
          </Typography>
          <TimeBlendImage
            { ...args }
            timeline={ timeline }
            aspectRatio="16/9"
          />
        </Box>
        <Box sx={ { mb: 4 } }>
          <Typography variant="h6" sx={ { mb: 2 } }>
            4:3 (스탠다드)
          </Typography>
          <TimeBlendImage
            { ...args }
            timeline={ timeline }
            aspectRatio="4/3"
          />
        </Box>
        <Box sx={ { mb: 4 } }>
          <Typography variant="h6" sx={ { mb: 2 } }>
            1:1 (정사각)
          </Typography>
          <TimeBlendImage
            { ...args }
            timeline={ timeline }
            aspectRatio="1/1"
          />
        </Box>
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
  args: {
    dayImage,
    nightImage,
    objectFit: 'cover',
  },
};
