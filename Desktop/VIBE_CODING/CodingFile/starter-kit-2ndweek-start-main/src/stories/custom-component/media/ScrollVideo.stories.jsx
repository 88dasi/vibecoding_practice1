import { ScrollVideo } from '../../../components/media/ScrollVideo';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { content } from '../../../data/content';

export default {
  title: 'Custom Component/ScrollVideo',
  component: ScrollVideo,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ScrollVideo

VideoScrubbing과 Typography를 사용한 스크롤 비디오 컴포넌트.

### 용도
- 히어로 섹션의 배경 비디오
- 스크롤 인터랙션이 있는 비디오 콘텐츠
- 시간대별 변화를 보여주는 비디오

### 특징
- 스크롤 위치에 따라 비디오 프레임 제어
- 하단에 시간 오버레이 표시 (12pm, 4pm, 8pm, 12am)
- VideoScrubbing 기반으로 부드러운 프레임 시킹
        `,
      },
    },
  },
  argTypes: {
    src: {
      control: false,
      description: '비디오 소스 경로',
      table: {
        type: { summary: 'string' },
      },
    },
    startInView: {
      control: 'boolean',
      description: '뷰포트 상단에서 시작하는 경우 true',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    ratio: {
      control: 'text',
      description: '비디오 비율 (예: "16/9", "4/3", "auto")',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'auto' },
      },
    },
    showTimeOverlay: {
      control: 'boolean',
      description: '시간 오버레이 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
};

/**
 * 기본 사용 예시 (스크롤해서 비디오 프레임 제어 확인)
 */
export const Docs = {
  render: (args) => (
    <Box>
      {/* 스크롤을 위한 상단 여백 */}
      <Box sx={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          ↓ 스크롤하여 비디오 프레임 제어를 확인하세요
        </Typography>
      </Box>

      {/* 스크롤 비디오 */}
      <Box sx={{ height: '300vh' }}>
        <ScrollVideo {...args} />
      </Box>

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          ↑ 위로 스크롤하여 비디오를 되감으세요
        </Typography>
      </Box>
    </Box>
  ),
  args: {
    src: content.hero.videos.row1Col1,
    startInView: false,
    ratio: 'auto',
    showTimeOverlay: true,
  },
};

/**
 * 뷰포트 상단에서 시작 (Hero 섹션용)
 */
export const StartInView = {
  render: () => (
    <Box>
      {/* 스크롤 비디오 - 상단에서 시작 */}
      <Box sx={{ height: '200vh' }}>
        <ScrollVideo
          src={content.hero.videos.row1Col2}
          startInView={true}
          ratio="16/9"
          showTimeOverlay={true}
        />
      </Box>

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          ↑ 위로 스크롤하여 비디오를 되감으세요
        </Typography>
      </Box>
    </Box>
  ),
};

/**
 * 시간 오버레이 없이 표시
 */
export const WithoutOverlay = {
  render: () => (
    <Box>
      {/* 스크롤을 위한 상단 여백 */}
      <Box sx={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          ↓ 스크롤하여 비디오 프레임 제어를 확인하세요
        </Typography>
      </Box>

      {/* 스크롤 비디오 */}
      <Box sx={{ height: '300vh' }}>
        <ScrollVideo
          src={content.hero.videos.row1Col1}
          startInView={false}
          ratio="auto"
          showTimeOverlay={false}
        />
      </Box>

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '50vh' }} />
    </Box>
  ),
};

/**
 * 다양한 비디오 비율
 */
export const AspectRatios = {
  render: () => (
    <Box>
      {/* 16/9 비율 */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
          16/9 비율
        </Typography>
        <Box sx={{ height: '200vh' }}>
          <ScrollVideo
            src={content.hero.videos.row1Col1}
            startInView={false}
            ratio="16/9"
            showTimeOverlay={true}
          />
        </Box>
      </Box>

      {/* 4/3 비율 */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
          4/3 비율
        </Typography>
        <Box sx={{ height: '200vh' }}>
          <ScrollVideo
            src={content.hero.videos.row1Col2}
            startInView={false}
            ratio="4/3"
            showTimeOverlay={true}
          />
        </Box>
      </Box>

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '50vh' }} />
    </Box>
  ),
};
