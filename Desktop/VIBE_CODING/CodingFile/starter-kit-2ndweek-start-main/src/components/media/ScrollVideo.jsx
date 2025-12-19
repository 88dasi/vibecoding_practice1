import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import VideoScrubbing from './VideoScrubbing';

/**
 * ScrollVideo 컴포넌트
 *
 * VideoScrubbing과 Typography를 사용한 스크롤 비디오 컴포넌트.
 * 스크롤 위치에 따라 비디오 프레임이 변하고, 하단에 시간 오버레이를 표시한다.
 *
 * 동작 방식:
 * 1. VideoScrubbing으로 스크롤 위치에 따라 비디오 프레임 제어
 * 2. onProgressChange 콜백으로 현재 진행도(0-1) 받기
 * 3. 하단에 시간 오버레이 표시 (12pm, 4pm, 8pm, 12am)
 * 4. progress 값에 따라 현재 시간대 계산
 *
 * Props:
 * @param {string} src - 비디오 소스 경로 [Required]
 * @param {React.RefObject} containerRef - 스크롤 추적용 컨테이너 요소 [Optional]
 * @param {boolean} startInView - 뷰포트 상단에서 시작하는 경우 true [Optional, 기본값: false]
 * @param {string} ratio - 비디오 비율 [Optional, 기본값: 'auto']
 * @param {boolean} showTimeOverlay - 시간 오버레이 표시 여부 [Optional, 기본값: true]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ScrollVideo
 *   src={videoSrc}
 *   startInView={true}
 *   ratio="16/9"
 *   showTimeOverlay={true}
 * />
 */
export function ScrollVideo({
  src,
  containerRef,
  startInView = false,
  ratio = 'auto',
  showTimeOverlay = true,
  sx,
  ...props
}) {
  const [progress, setProgress] = useState(0);

  /**
   * progress 값(0-1)에 따라 시간대 텍스트 계산
   * 0 → 12pm (Day)
   * 0.33 → 4pm (Afternoon)
   * 0.67 → 8pm (Evening)
   * 1 → 12am (Night)
   */
  const getTimeLabel = (progress) => {
    if (progress < 0.165) return '12pm';
    if (progress < 0.5) return '4pm';
    if (progress < 0.835) return '8pm';
    return '12am';
  };

  /**
   * progress 값에 따라 시간대 설명 계산
   */
  const getTimeDescription = (progress) => {
    if (progress < 0.165) return 'Day';
    if (progress < 0.5) return 'Afternoon';
    if (progress < 0.835) return 'Evening';
    return 'Night';
  };

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        ...sx,
      }}
      {...props}
    >
      {/* 비디오 스크러빙 */}
      <VideoScrubbing
        src={src}
        containerRef={containerRef}
        startInView={startInView}
        ratio={ratio}
        onProgressChange={setProgress}
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* 시간 오버레이 */}
      {showTimeOverlay && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 16,
            left: 16,
            zIndex: 10,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(8px)',
            borderRadius: 1,
            px: 2,
            py: 1,
            pointerEvents: 'none',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'white',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {getTimeLabel(progress)} · {getTimeDescription(progress)}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
