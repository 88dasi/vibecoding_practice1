import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CircleDot, Repeat, Activity } from 'lucide-react';
import { CustomCard } from './CustomCard';

/**
 * BrandValueCard 컴포넌트
 *
 * CustomCard와 lucide-react 아이콘을 조합한 브랜드 가치 카드 컴포넌트.
 * 아이콘, 제목, 설명, 상세 설명을 표시한다.
 *
 * 동작 방식:
 * 1. icon 문자열을 기반으로 lucide-react 아이콘 컴포넌트 매핑
 * 2. CustomCard의 children으로 Stack 레이아웃 구성
 * 3. 아이콘, 제목, 설명, 상세 설명을 순서대로 표시
 *
 * Props:
 * @param {string} icon - 아이콘 이름 ('CircleDot', 'Repeat', 'Activity') [Required]
 * @param {string} title - 카드 제목 [Required]
 * @param {string} description - 간략 설명 [Required]
 * @param {string} detailedDescription - 상세 설명 [Required]
 * @param {function} onClick - 카드 클릭 이벤트 핸들러 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandValueCard
 *   icon="CircleDot"
 *   title="환경 반응형 라이팅"
 *   description="시간과 환경에 따라 자동으로 조도와 색온도를 조절합니다."
 *   detailedDescription="하루의 리듬을 따라 빛의 강도와 색온도를 부드럽게 조율하여..."
 *   onClick={handleClick}
 * />
 */
export function BrandValueCard({
  icon,
  title,
  description,
  detailedDescription,
  onClick,
  sx,
  ...props
}) {
  /**
   * 아이콘 문자열을 lucide-react 컴포넌트로 매핑
   */
  const iconMap = {
    CircleDot: CircleDot,
    Repeat: Repeat,
    Activity: Activity,
  };

  const IconComponent = iconMap[icon] || CircleDot;

  return (
    <CustomCard
      layout="vertical"
      variant="ghost"
      contentPadding="md"
      isInteractive={!!onClick}
      onClick={onClick}
      sx={sx}
      {...props}
    >
      <Stack spacing={2}>
        {/* 아이콘 */}
        <IconComponent size={32} strokeWidth={1.5} />

        {/* 제목 */}
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>

        {/* 간략 설명 */}
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>

        {/* 상세 설명 */}
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          {detailedDescription}
        </Typography>
      </Stack>
    </CustomCard>
  );
}
