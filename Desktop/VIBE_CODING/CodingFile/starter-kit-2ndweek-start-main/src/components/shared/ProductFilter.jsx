import { useState } from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { PRODUCT_TYPES } from '../../data/products';

/**
 * ProductFilter 컴포넌트
 *
 * Tabs와 Tab을 사용한 제품 타입 필터.
 * PRODUCT_TYPES(CEILING, STAND, WALL, DESK)를 세로 탭 형태로 표시한다.
 *
 * 동작 방식:
 * 1. All/Ceiling/Stand/Wall/Desk 탭을 세로로 배치
 * 2. 탭 클릭 시 onFilterChange 콜백으로 선택된 타입 전달
 * 3. 'all' 선택 시 null 전달 (전체 제품 표시)
 *
 * Props:
 * @param {function} onFilterChange - 필터 변경 콜백 (type: string | null) [Optional]
 * @param {string} defaultFilter - 기본 필터 값 [Optional, 기본값: 'all']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductFilter
 *   onFilterChange={(type) => console.log(type)}
 *   defaultFilter="all"
 * />
 */
export function ProductFilter({
  onFilterChange,
  defaultFilter = 'all',
  sx,
  ...props
}) {
  const [selectedFilter, setSelectedFilter] = useState(defaultFilter);

  /**
   * 탭 변경 핸들러
   */
  const handleChange = (_, newValue) => {
    setSelectedFilter(newValue);
    if (onFilterChange) {
      // 'all'이면 null, 아니면 해당 타입 값 전달
      onFilterChange(newValue === 'all' ? null : newValue);
    }
  };

  /**
   * 필터 옵션
   */
  const filters = [
    { value: 'all', label: 'All' },
    { value: PRODUCT_TYPES.CEILING, label: 'Ceiling' },
    { value: PRODUCT_TYPES.STAND, label: 'Stand' },
    { value: PRODUCT_TYPES.WALL, label: 'Wall' },
    { value: PRODUCT_TYPES.DESK, label: 'Desk' },
  ];

  return (
    <Box sx={{ ...sx }} {...props}>
      <Tabs
        orientation="vertical"
        value={selectedFilter}
        onChange={handleChange}
        sx={{
          borderRight: 1,
          borderColor: 'divider',
          minWidth: 120,
          '& .MuiTab-root': {
            alignItems: 'flex-start',
            textAlign: 'left',
            minHeight: 48,
            px: 2,
          },
          '& .MuiTabs-indicator': {
            left: 0,
            right: 'auto',
          },
        }}
      >
        {filters.map((filter) => (
          <Tab
            key={filter.value}
            value={filter.value}
            label={filter.label}
          />
        ))}
      </Tabs>
    </Box>
  );
}
