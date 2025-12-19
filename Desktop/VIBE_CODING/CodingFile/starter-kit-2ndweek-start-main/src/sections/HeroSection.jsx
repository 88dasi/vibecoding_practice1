import { useRef } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LineGrid from '../components/layout/LineGrid';
import { ScrollVideo } from '../components/media/ScrollVideo';
import { content } from '../data/content';

/**
 * HeroSection 섹션
 *
 * LineGrid와 Grid, ScrollVideo, Typography를 사용한 히어로 섹션.
 * content.js의 hero.videos.row1Col1과 hero.videos.row1Col2 비디오를 사용하고,
 * hero.title과 hero.subtitle을 오버레이로 표시한다.
 * Grid 비율은 8:4로 설정한다.
 *
 * 동작 방식:
 * 1. LineGrid로 전체 섹션을 감싸 라인 보더 적용
 * 2. Grid로 8:4 비율의 2열 레이아웃 생성
 * 3. 각 Grid item에 ScrollVideo 배치
 * 4. 첫 번째 Grid item 위에 title과 subtitle 오버레이
 * 5. 스크롤에 따라 비디오 프레임 제어
 *
 * Props:
 * @param {string} title - 히어로 타이틀 [Optional, 기본값: content.hero.title]
 * @param {string} subtitle - 히어로 서브타이틀 [Optional, 기본값: content.hero.subtitle]
 * @param {string} video1 - 첫 번째 비디오 소스 [Optional, 기본값: content.hero.videos.row1Col1]
 * @param {string} video2 - 두 번째 비디오 소스 [Optional, 기본값: content.hero.videos.row1Col2]
 * @param {string} minHeight - 최소 높이 [Optional, 기본값: '100vh']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <HeroSection
 *   title="Lumenstate"
 *   subtitle="Light defines the space."
 *   video1={landscapeMotion}
 *   video2={product9Motion}
 * />
 */
export function HeroSection({
  title = content.hero.title,
  subtitle = content.hero.subtitle,
  video1 = content.hero.videos.row1Col1,
  video2 = content.hero.videos.row1Col2,
  minHeight = '70vh',
  sx,
  ...props
}) {
  const containerRef = useRef(null);

  return (
    <Box
      ref={containerRef}
      component="section"
      sx={{
        position: 'relative',
        minHeight,
        width: '100%',
        ...sx,
      }}
      {...props}
    >
      <LineGrid container gap={0}>
        {/* 첫 번째 Grid (8/12) */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Box sx={{ position: 'relative', height: minHeight }}>
            {/* 스크롤 비디오 */}
            <ScrollVideo
              src={video1}
              containerRef={containerRef}
              startInView={true}
              ratio="auto"
              showTimeOverlay={true}
              sx={{ height: '100%' }}
            />

            {/* 타이틀 오버레이 */}
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                textAlign: 'center',
                width: '90%',
              }}
            >
              <Stack spacing={2}>
                {/* 타이틀 */}
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: '3rem', md: '4rem', lg: '5rem' },
                    color: 'white',
                    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                  }}
                >
                  {title}
                </Typography>

                {/* 서브타이틀 */}
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    color: 'white',
                    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                  }}
                >
                  {subtitle}
                </Typography>
              </Stack>
            </Box>
          </Box>
        </Grid>

        {/* 두 번째 Grid (4/12) */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ height: minHeight }}>
            <ScrollVideo
              src={video2}
              containerRef={containerRef}
              startInView={true}
              ratio="auto"
              showTimeOverlay={true}
              sx={{ height: '100%' }}
            />
          </Box>
        </Grid>
      </LineGrid>
    </Box>
  );
}
