import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CustomCard } from './CustomCard';
import { TimeBlendImage } from '../media/TimeBlendImage';

/**
 * ProductCard 컴포넌트
 *
 * CustomCard와 TimeBlendImage를 조합한 제품 카드 컴포넌트.
 * 제품의 낮/밤 이미지를 timeline에 따라 블렌딩하여 표시하고,
 * 제품 정보(title, type, lux, kelvin)를 하단에 표시한다.
 *
 * 동작 방식:
 * 1. TimeBlendImage로 제품 이미지(낮/밤)를 timeline 값에 따라 블렌딩
 * 2. CustomCard의 mediaSlot에 TimeBlendImage 전달
 * 3. 제품 정보를 Stack과 Typography로 구성하여 children으로 전달
 *
 * Props:
 * @param {string} title - 제품 제목 [Required]
 * @param {string} type - 제품 타입 [Required]
 * @param {number} lux - 제품 조도 (lx) [Required]
 * @param {number} kelvin - 제품 색온도 (K) [Required]
 * @param {Array<string>} images - 제품 이미지 배열 ([dayImage, nightImage]) [Required]
 * @param {number} timeline - 이미지 블렌딩 타임라인 (0~1) [Optional, 기본값: 0.5]
 * @param {function} onClick - 카드 클릭 이벤트 핸들러 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductCard
 *   title="Lumen Desk Pro"
 *   type="ceiling"
 *   lux={260}
 *   kelvin={3200}
 *   images={[dayImageUrl, nightImageUrl]}
 *   timeline={0.5}
 *   onClick={handleClick}
 * />
 */
export function ProductCard({
  title,
  type,
  lux,
  kelvin,
  images,
  timeline = 0.5,
  onClick,
  sx,
  ...props
}) {
  /**
   * 이미지 배열에서 dayImage와 nightImage 추출
   */
  const dayImage = images?.[0] || '';
  const nightImage = images?.[1] || '';

  return (
    <CustomCard
      layout="vertical"
      mediaRatio="auto"
      variant="ghost"
      isInteractive={ !!onClick }
      onClick={ onClick }
      mediaSlot={
        <TimeBlendImage
          dayImage={ dayImage }
          nightImage={ nightImage }
          timeline={ timeline }
          aspectRatio="auto"
          objectFit="cover"
        />
      }
      contentPadding="none"
      gap="sm"
      sx={ sx }
      { ...props }
    >
      <Stack spacing={ 0.5 }>
        {/* 제품 제목 */}
        <Typography variant="h6" sx={ { fontWeight: 600 } }>
          { title }
        </Typography>

        {/* 제품 타입 */}
        <Typography variant="caption" color="text.secondary" sx={ { textTransform: 'uppercase' } }>
          { type }
        </Typography>

        {/* 제품 스펙 (lux, kelvin) */}
        <Typography variant="body2" color="text.secondary">
          { lux } lx · { kelvin } K
        </Typography>
      </Stack>
    </CustomCard>
  );
}
