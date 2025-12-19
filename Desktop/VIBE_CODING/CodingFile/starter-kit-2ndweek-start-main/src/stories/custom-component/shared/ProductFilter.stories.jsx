import { ProductFilter } from '../../../components/shared/ProductFilter';
import Box from '@mui/material/Box';

export default {
  title: 'Custom Component/ProductFilter',
  component: ProductFilter,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductFilter

Tabs와 Tab을 사용한 제품 타입 필터.

### 용도
- 제품 목록 필터링
- All/Ceiling/Stand/Wall/Desk 타입별 분류
- 세로 탭 형태로 표시

### 특징
- 세로 방향 탭 레이아웃
- PRODUCT_TYPES 기반 필터 옵션
- 선택 시 콜백으로 타입 전달
        `,
      },
    },
  },
  argTypes: {
    onFilterChange: {
      action: 'filter changed',
      description: '필터 변경 콜백 (type: string | null)',
    },
    defaultFilter: {
      control: 'select',
      options: ['all', 'ceiling', 'stand', 'wall', 'desk'],
      description: '기본 필터 값',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'all' },
      },
    },
    sx: {
      control: 'object',
      description: '추가 스타일',
      table: {
        type: { summary: 'object' },
      },
    },
  },
};

/**
 * 기본 사용 예시
 */
export const Docs = {
  args: {
    defaultFilter: 'all',
  },
};

/**
 * 기본 필터 변경
 */
export const WithDefaultFilter = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 4 }}>
      <Box>
        <Box sx={{ mb: 1, fontWeight: 600 }}>All (기본)</Box>
        <ProductFilter defaultFilter="all" />
      </Box>
      <Box>
        <Box sx={{ mb: 1, fontWeight: 600 }}>Ceiling</Box>
        <ProductFilter defaultFilter="ceiling" />
      </Box>
      <Box>
        <Box sx={{ mb: 1, fontWeight: 600 }}>Wall</Box>
        <ProductFilter defaultFilter="wall" />
      </Box>
    </Box>
  ),
};

/**
 * 콜백 사용 예시
 */
export const WithCallback = {
  render: () => {
    const handleFilterChange = (type) => {
      console.log('Selected filter:', type);
    };

    return <ProductFilter onFilterChange={handleFilterChange} />;
  },
};
