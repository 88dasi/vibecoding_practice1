import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TimeBlendImage } from './TimeBlendImage';

/**
 * ProductGallery 컴포넌트
 *
 * TimeBlendImage를 사용한 제품 이미지 갤러리.
 * 메인 이미지 + 썸네일 스트립 형태로, timeline 값에 따라 낮/밤 이미지 블렌딩을 지원한다.
 * 페이지네이션 인디케이터로 현재 위치를 표시한다.
 *
 * 동작 방식:
 * 1. images 배열에서 현재 선택된 이미지를 메인으로 표시
 * 2. 하단에 썸네일 스트립을 배치하고 클릭으로 이미지 전환
 * 3. 좌우 화살표 버튼으로 이전/다음 이미지 이동
 * 4. 페이지네이션 인디케이터로 현재 이미지 위치 표시
 * 5. timeline 값에 따라 모든 이미지의 낮/밤 블렌딩 제어
 *
 * Props:
 * @param {Array} images - 이미지 배열 [[dayImg1, nightImg1], [dayImg2, nightImg2], ...] [Required]
 * @param {number} timeline - 이미지 블렌딩 타임라인 (0~1) [Optional, 기본값: 0.5]
 * @param {number} initialIndex - 초기 이미지 인덱스 [Optional, 기본값: 0]
 * @param {string} aspectRatio - 메인 이미지 종횡비 [Optional, 기본값: '4/3']
 * @param {boolean} showThumbnails - 썸네일 스트립 표시 여부 [Optional, 기본값: true]
 * @param {boolean} showArrows - 화살표 버튼 표시 여부 [Optional, 기본값: true]
 * @param {boolean} showIndicator - 페이지네이션 인디케이터 표시 여부 [Optional, 기본값: true]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductGallery
 *   images={[
 *     [dayImage1, nightImage1],
 *     [dayImage2, nightImage2],
 *     [dayImage3, nightImage3],
 *   ]}
 *   timeline={0.5}
 *   aspectRatio="4/3"
 * />
 */
export function ProductGallery({
  images,
  timeline = 0.5,
  initialIndex = 0,
  aspectRatio = '4/3',
  showThumbnails = true,
  showArrows = true,
  showIndicator = true,
  sx,
  ...props
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  /**
   * 이미지 배열 검증
   */
  if (!images || images.length === 0) {
    return null;
  }

  /**
   * 현재 이미지의 day/night 소스 추출
   */
  const currentImage = images[currentIndex] || images[0];
  const dayImage = currentImage[0];
  const nightImage = currentImage[1];

  /**
   * 이전 이미지로 이동
   */
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  /**
   * 다음 이미지로 이동
   */
  const handleNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  /**
   * 특정 이미지로 이동
   */
  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <Stack spacing={2} sx={sx} {...props}>
      {/* 메인 이미지 섹션 */}
      <Box sx={{ position: 'relative' }}>
        {/* 메인 이미지 */}
        <TimeBlendImage
          dayImage={dayImage}
          nightImage={nightImage}
          timeline={timeline}
          aspectRatio={aspectRatio}
          objectFit="cover"
        />

        {/* 화살표 버튼 */}
        {showArrows && images.length > 1 && (
          <>
            {/* 이전 버튼 */}
            <IconButton
              onClick={handlePrev}
              sx={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'background.paper',
                opacity: 0.8,
                '&:hover': {
                  opacity: 1,
                  backgroundColor: 'background.paper',
                },
              }}
            >
              <ChevronLeft size={24} />
            </IconButton>

            {/* 다음 버튼 */}
            <IconButton
              onClick={handleNext}
              sx={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'background.paper',
                opacity: 0.8,
                '&:hover': {
                  opacity: 1,
                  backgroundColor: 'background.paper',
                },
              }}
            >
              <ChevronRight size={24} />
            </IconButton>
          </>
        )}

        {/* 페이지네이션 인디케이터 */}
        {showIndicator && images.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 1,
            }}
          >
            {images.map((_, index) => (
              <Box
                key={index}
                onClick={() => handleThumbnailClick(index)}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: index === currentIndex ? 'primary.main' : 'background.paper',
                  opacity: index === currentIndex ? 1 : 0.5,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    opacity: 1,
                  },
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* 썸네일 스트립 */}
      {showThumbnails && images.length > 1 && (
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            overflowY: 'hidden',
            pb: 1,
            '&::-webkit-scrollbar': {
              height: 4,
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'grey.400',
              borderRadius: 2,
            },
          }}
        >
          {images.map((image, index) => (
            <Box
              key={index}
              onClick={() => handleThumbnailClick(index)}
              sx={{
                flexShrink: 0,
                width: 80,
                cursor: 'pointer',
                opacity: index === currentIndex ? 1 : 0.6,
                transition: 'opacity 0.3s ease',
                border: index === currentIndex ? '2px solid' : '2px solid transparent',
                borderColor: 'primary.main',
                borderRadius: 1,
                overflow: 'hidden',
                '&:hover': {
                  opacity: 1,
                },
              }}
            >
              <TimeBlendImage
                dayImage={image[0]}
                nightImage={image[1]}
                timeline={timeline}
                aspectRatio="1/1"
                objectFit="cover"
              />
            </Box>
          ))}
        </Box>
      )}
    </Stack>
  );
}
