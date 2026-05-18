import type { GroupedData, SettlementType } from '@/types/grouped';
import type { ColumnsType } from 'antd/es/table';

/**
 * GroupedList 组件 Props
 */
export interface GroupedListProps<T = any> {
  /** 分组数据 */
  groups: GroupedData<T>[];
  /** 表格列定义 */
  columns: ColumnsType<T>;
  /** 加载状态 */
  loading?: boolean;
  /** 默认展开的分组 key 数组 */
  defaultExpandedKeys?: string[];
  /** 分组展开状态改变回调 */
  onExpandChange?: (expandedKeys: string[]) => void;
  /** 点击汇总信息回调 */
  onSummaryClick?: (productType: string, settlementType: SettlementType) => void;
  /** 商品类型字段名 */
  primaryFieldLabel?: string;
  /** 结算单类型字段名 */
  secondaryFieldLabel?: string;
}

/**
 * GroupHeader 组件 Props
 */
export interface GroupHeaderProps {
  /** 商品类型 */
  productType: string;
  /** 结算单类型 */
  settlementType: SettlementType;
  /** 数据条数 */
  count: number;
  /** 金额总计 */
  totalAmount: number;
  /** 点击回调 */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
