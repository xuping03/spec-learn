/**
 * 结算单类型枚举
 */
export type SettlementType = 'retail' | 'wholesale' | 'consignment' | 'other';

/**
 * 结算单类型标签映射
 */
export const SettlementTypeLabels: Record<SettlementType, string> = {
  retail: '零售',
  wholesale: '批发',
  consignment: '代销',
  other: '其他',
};

/**
 * 分组汇总信息
 */
export interface GroupSummary {
  /** 商品类型 */
  productType: string;
  /** 结算单类型 */
  settlementType: SettlementType;
  /** 数据条数 */
  count: number;
  /** 金额总计 */
  totalAmount: number;
}

/**
 * 分组数据
 */
export interface GroupedData<T = any> {
  /** 商品类型 */
  productType: string;
  /** 结算单类型 */
  settlementType: SettlementType;
  /** 数据条数 */
  count: number;
  /** 金额总计 */
  totalAmount: number;
  /** 该分组下的详细数据列表 */
  items: T[];
}

/**
 * 分组配置
 */
export interface GroupConfig {
  /** 一级分组字段 */
  primaryField: string;
  /** 二级分组字段 */
  secondaryField: string;
  /** 金额字段名 */
  amountField: string;
}

/**
 * 分组查询参数
 */
export interface GroupedListParams {
  /** 是否返回分组数据 */
  groupBy?: string;
  /** 是否返回聚合信息 */
  aggregate?: boolean;
  /** 搜索关键词 */
  keyword?: string;
  /** 分页页码 */
  page?: number;
  /** 分页大小 */
  pageSize?: number;
}

/**
 * 分组列表响应
 */
export interface GroupedListResponse<T = any> {
  /** 分组数据列表 */
  groups: GroupedData<T>[];
  /** 总分组数 */
  totalGroups: number;
  /** 总数据条数 */
  totalItems: number;
  /** 总金额 */
  totalAmount: number;
}

/**
 * 分组展开状态
 */
export interface GroupExpandState {
  /** 分组唯一标识 (例如: "electronics-retail") */
  [groupKey: string]: boolean;
}
