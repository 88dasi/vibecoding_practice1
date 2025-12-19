import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Sun, Sunset, Moon } from 'lucide-react';
import { useTimeline } from '../../hooks/useTimeline';

/**
 * TimelineSlider 컴포넌트
 *
 * Slider와 lucide-react 아이콘(Sun, Sunset, Moon)을 사용한 시간대 슬라이더.
 * 4개 지점(12pm, 4pm, 8pm, 12am)에 스냅되고, useTimeline 훅으로 전역 상태와 연동된다.
 *
 * 동작 방식:
 * 1. 사용자가 슬라이더를 드래그하면 4개 지점 중 가장 가까운 곳에 스냅
 * 2. useTimeline 훅으로 전역 timeline 값 읽기/쓰기
 * 3. timeline 값(0, 0.33, 0.67, 1)에 따라 현재 시간대 아이콘과 텍스트 표시
 * 4. 슬라이더 marks에 시간대별 아이콘 배치
 *
 * Props:
 * @param {boolean} showLabel - 현재 시간대 라벨 표시 여부 [Optional, 기본값: true]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <TimelineSlider showLabel={true} />
 */
export function TimelineSlider({
  showLabel = true,
  sx,
  ...props
}) {
  const { timeline, setTimeline } = useTimeline();

  /**
   * 4개 지점의 timeline 값과 정보
   * 12pm (0), 4pm (0.33), 8pm (0.67), 12am (1)
   */
  const timePoints = useMemo(() => [
    { value: 0, label: '12pm', icon: Sun, time: 'Day' },
    { value: 0.33, label: '4pm', icon: Sun, time: 'Afternoon' },
    { value: 0.67, label: '8pm', icon: Sunset, time: 'Evening' },
    { value: 1, label: '12am', icon: Moon, time: 'Night' },
  ], []);

  /**
   * timeline 값에 따라 현재 시간대 정보 반환
   */
  const currentTimePoint = useMemo(() => {
    // timeline 값과 가장 가까운 지점 찾기
    let closest = timePoints[0];
    let minDiff = Math.abs(timeline - timePoints[0].value);

    for (let i = 1; i < timePoints.length; i++) {
      const diff = Math.abs(timeline - timePoints[i].value);
      if (diff < minDiff) {
        minDiff = diff;
        closest = timePoints[i];
      }
    }

    return closest;
  }, [timeline, timePoints]);

  /**
   * 슬라이더 변경 이벤트 핸들러
   * 4개 지점 중 가장 가까운 곳에 스냅
   */
  const handleChange = (_, value) => {
    // 가장 가까운 지점 찾기
    let closest = timePoints[0].value;
    let minDiff = Math.abs(value - timePoints[0].value);

    for (let i = 1; i < timePoints.length; i++) {
      const diff = Math.abs(value - timePoints[i].value);
      if (diff < minDiff) {
        minDiff = diff;
        closest = timePoints[i].value;
      }
    }

    setTimeline(closest);
  };

  /**
   * 슬라이더 marks 생성
   * 각 지점에 아이콘 표시
   */
  const marks = useMemo(() => timePoints.map((point) => ({
    value: point.value,
    label: (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0.5,
        }}
      >
        <point.icon size={16} strokeWidth={1.5} />
        <Typography variant="caption" sx={{ fontSize: 10 }}>
          {point.label}
        </Typography>
      </Box>
    ),
  })), [timePoints]);

  const CurrentIcon = currentTimePoint.icon;

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        ...sx,
      }}
      {...props}
    >
      <Box sx={{ width: '100%', maxWidth: 600 }}>
        <Stack spacing={2}>
          {/* 현재 시간대 표시 */}
          {showLabel && (
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
              <CurrentIcon size={20} strokeWidth={1.5} />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {currentTimePoint.time} ({currentTimePoint.label})
              </Typography>
            </Stack>
          )}

          {/* 슬라이더 */}
          <Slider
            value={timeline}
            onChange={handleChange}
            min={0}
            max={1}
            step={0.01}
            marks={marks}
            sx={{
              height: 6,
              borderRadius: 0,
              '& .MuiSlider-rail': {
                borderRadius: 0,
                opacity: 1,
                backgroundColor: 'grey.300',
              },
              '& .MuiSlider-track': {
                borderRadius: 0,
                border: 'none',
              },
              '& .MuiSlider-thumb': {
                width: 4,
                height: 24,
                borderRadius: 0,
                '&:hover': {
                  boxShadow: 'none',
                },
                '&.Mui-focusVisible': {
                  boxShadow: 'none',
                },
                '&.Mui-active': {
                  boxShadow: 'none',
                },
              },
              '& .MuiSlider-mark': {
                display: 'none',
              },
              '& .MuiSlider-markLabel': {
                top: 32,
              },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}
