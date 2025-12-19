import { TimelineSlider } from '../../../components/shared/TimelineSlider';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { TimeBlendImage } from '../../../components/media/TimeBlendImage';
import { useTimeline } from '../../../hooks/useTimeline';
import dayImage from '../../../assets/product/1-1.png';
import nightImage from '../../../assets/product/1.png';

export default {
  title: 'Custom Component/TimelineSlider',
  component: TimelineSlider,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
## TimelineSlider

Slider와 lucide-react 아이콘을 사용한 시간대 슬라이더.

### 용도
- 제품 쇼케이스의 시간대 조절
- 낮/밤 이미지 블렌딩 컨트롤
- 전역 타임라인 상태 관리

### 특징
- 4개 지점(12pm, 4pm, 8pm, 12am)에 스냅
- useTimeline 훅으로 전역 상태 관리
- Sun, Sunset, Moon 아이콘 표시
        `,
      },
    },
  },
  argTypes: {
    showLabel: {
      control: 'boolean',
      description: '현재 시간대 라벨 표시 여부',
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
  render: (args) => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <TimelineSlider {...args} />
    </Box>
  ),
  args: {
    showLabel: true,
  },
};

/**
 * TimeBlendImage와 연동
 */
const WithTimeBlendImageComponent = () => {
  const { timeline } = useTimeline();

  return (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <Stack spacing={3}>
        {/* 이미지 미리보기 */}
        <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}>
          <TimeBlendImage
            dayImage={dayImage}
            nightImage={nightImage}
            timeline={timeline}
            aspectRatio="1/1"
            objectFit="cover"
          />
        </Box>

        {/* 타임라인 정보 */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Timeline: {timeline.toFixed(2)}
          </Typography>
        </Box>

        {/* 슬라이더 */}
        <TimelineSlider showLabel={true} />
      </Stack>
    </Box>
  );
};

export const WithTimeBlendImage = {
  render: () => <WithTimeBlendImageComponent />,
};

/**
 * 라벨 없이 표시
 */
export const WithoutLabel = {
  render: () => (
    <Box sx={{ width: '100%', maxWidth: 600 }}>
      <TimelineSlider showLabel={false} />
    </Box>
  ),
};

/**
 * 여러 컴포넌트 간 상태 공유 (전역 상태)
 */
const SharedStateComponent = () => {
  const { timeline } = useTimeline();

  return (
    <Box sx={{ width: '100%', maxWidth: 800 }}>
      <Stack spacing={3}>
        {/* 슬라이더 1 */}
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Slider 1
          </Typography>
          <TimelineSlider showLabel={true} />
        </Box>

        {/* 슬라이더 2 (동일한 전역 상태 공유) */}
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Slider 2 (동일한 상태 공유)
          </Typography>
          <TimelineSlider showLabel={true} />
        </Box>

        {/* 현재 timeline 값 표시 */}
        <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
          <Typography variant="body2" color="text.secondary">
            전역 Timeline 값: {timeline.toFixed(2)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            두 슬라이더는 useTimeline 훅으로 동일한 상태를 공유합니다.
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export const SharedState = {
  render: () => <SharedStateComponent />,
};
