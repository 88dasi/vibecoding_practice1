import { HeroSection } from '../../sections/HeroSection';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { content } from '../../data/content';

export default {
  title: 'Section/HeroSection',
  component: HeroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## HeroSection

LineGrid, Grid, ScrollVideo, Typography를 조합한 히어로 섹션.

### 용도
- 랜딩 페이지의 히어로 섹션
- 스크롤 인터랙션이 있는 비디오 배경
- 브랜드 타이틀과 서브타이틀 표시

### 특징
- 8:4 비율의 2열 Grid 레이아웃
- LineGrid로 라인 보더 적용
- ScrollVideo로 스크롤에 따라 비디오 프레임 제어
- title과 subtitle을 오버레이로 표시
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '히어로 타이틀',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.hero.title' },
      },
    },
    subtitle: {
      control: 'text',
      description: '히어로 서브타이틀',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.hero.subtitle' },
      },
    },
    video1: {
      control: false,
      description: '첫 번째 비디오 소스',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.hero.videos.row1Col1' },
      },
    },
    video2: {
      control: false,
      description: '두 번째 비디오 소스',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'content.hero.videos.row1Col2' },
      },
    },
    minHeight: {
      control: 'text',
      description: '최소 높이',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '100vh' },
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
      {/* 히어로 섹션 */}
      <HeroSection {...args} />

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
        <Typography variant="h5" color="text.secondary">
          ↑ 위로 스크롤하여 비디오를 되감으세요
        </Typography>
      </Box>
    </Box>
  ),
  args: {
    title: content.hero.title,
    subtitle: content.hero.subtitle,
    video1: content.hero.videos.row1Col1,
    video2: content.hero.videos.row1Col2,
    minHeight: '100vh',
  },
};

/**
 * 커스텀 텍스트
 */
export const CustomText = {
  render: () => (
    <Box>
      {/* 히어로 섹션 */}
      <HeroSection
        title="Light is the State of Space"
        subtitle="Adaptive lighting that follows the rhythm of your day"
        video1={content.hero.videos.row1Col1}
        video2={content.hero.videos.row1Col2}
        minHeight="100vh"
      />

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '100vh', bgcolor: 'background.default' }} />
    </Box>
  ),
};

/**
 * 다양한 높이
 */
export const DifferentHeights = {
  render: () => (
    <Box>
      {/* 80vh */}
      <HeroSection
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        video1={content.hero.videos.row1Col1}
        video2={content.hero.videos.row1Col2}
        minHeight="80vh"
      />

      {/* 구분선 */}
      <Box sx={{ height: '20vh', bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          ↓ 다음 섹션
        </Typography>
      </Box>

      {/* 120vh */}
      <HeroSection
        title="Taller Section"
        subtitle="With increased height for more scrolling room"
        video1={content.hero.videos.row1Col2}
        video2={content.hero.videos.row1Col1}
        minHeight="120vh"
      />

      {/* 스크롤을 위한 하단 여백 */}
      <Box sx={{ height: '50vh', bgcolor: 'background.default' }} />
    </Box>
  ),
};
