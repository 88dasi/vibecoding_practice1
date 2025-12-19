import Box from '@mui/material/Box';

/**
 * TimeBlendImage 컴포넌트
 *
 * timeline 값(0~1)에 따라 낮/밤 이미지를 opacity 블렌딩하는 컴포넌트.
 * 두 이미지를 absolute 포지션으로 겹쳐서 연속적인 블렌딩 효과를 제공한다.
 *
 * 동작 방식:
 * 1. dayImage와 nightImage를 absolute로 겹쳐서 배치
 * 2. timeline 값이 0이면 dayImage만 보임 (nightImage opacity: 0)
 * 3. timeline 값이 1이면 nightImage만 보임 (nightImage opacity: 1)
 * 4. 0과 1 사이의 값에서는 두 이미지가 블렌딩됨
 *
 * Props:
 * @param {string} dayImage - 낮 이미지 소스 (timeline: 0) [Required]
 * @param {string} nightImage - 밤 이미지 소스 (timeline: 1) [Required]
 * @param {number} timeline - 블렌딩 타임라인 값 (0~1) [Required, 기본값: 0]
 * @param {string} aspectRatio - 컨테이너 종횡비 [Optional, 기본값: '16/9']
 * @param {string} objectFit - 이미지 맞춤 방식 [Optional, 기본값: 'cover']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <TimeBlendImage
 *   dayImage="/images/day.jpg"
 *   nightImage="/images/night.jpg"
 *   timeline={0.5}
 * />
 */
export function TimeBlendImage({
  dayImage,
  nightImage,
  timeline = 0,
  aspectRatio = '16/9',
  objectFit = 'cover',
  sx,
  ...props
}) {
  /**
   * timeline 값을 0~1 범위로 제한
   */
  const clampedTimeline = Math.max(0, Math.min(1, timeline));

  /**
   * nightImage의 opacity는 timeline 값과 동일
   * timeline이 0이면 opacity: 0 (낮 이미지만 보임)
   * timeline이 1이면 opacity: 1 (밤 이미지만 보임)
   */
  const nightOpacity = clampedTimeline;

  /**
   * aspectRatio가 'auto'일 때와 아닐 때 다르게 처리
   * - auto: 이미지 원본 비율 유지 (relative positioning, height: auto)
   * - 고정값: aspectRatio 사용 (absolute positioning)
   */
  const isAutoRatio = aspectRatio === 'auto';

  if (isAutoRatio) {
    // auto ratio: 원본 비율 유지
    return (
      <Box
        sx={ {
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: 'grey.900',
          ...sx,
        } }
        { ...props }
      >
        {/* 낮 이미지 - 항상 opacity: 1 (배경) */}
        <Box
          component="img"
          src={ dayImage }
          alt="Day image"
          sx={ {
            display: 'block',
            width: '100%',
            height: 'auto',
            objectFit,
            opacity: 1,
          } }
        />

        {/* 밤 이미지 - timeline에 따라 opacity 변화 (전경, absolute) */}
        <Box
          component="img"
          src={ nightImage }
          alt="Night image"
          sx={ {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit,
            opacity: nightOpacity,
          } }
        />
      </Box>
    );
  }

  // 고정 aspectRatio
  return (
    <Box
      sx={ {
        position: 'relative',
        width: '100%',
        aspectRatio,
        overflow: 'hidden',
        backgroundColor: 'grey.900',
        ...sx,
      } }
      { ...props }
    >
      {/* 낮 이미지 - 항상 opacity: 1 (배경) */}
      <Box
        component="img"
        src={ dayImage }
        alt="Day image"
        sx={ {
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit,
          opacity: 1,
        } }
      />

      {/* 밤 이미지 - timeline에 따라 opacity 변화 (전경) */}
      <Box
        component="img"
        src={ nightImage }
        alt="Night image"
        sx={ {
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit,
          opacity: nightOpacity,
        } }
      />
    </Box>
  );
}
