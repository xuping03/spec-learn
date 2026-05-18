import type { SettlementType } from './grouped';

/**
 * 门店数据
 */
export interface StoreData {
  /** 门店 ID */
  id: string;
  /** 门店名称 */
  name: string;
  /** 所属区域 */
  region: string;
  /** 详细地址 */
  address: string;
  /** 销售数量 */
  salesCount: number;
  /** 销售金额 */
  salesAmount: number;
  /** 最近销售时间 */
  lastSaleTime: string;
  /** 商品类型 */
  productType?: string;
  /** 结算单类型 */
  settlementType?: SettlementType;
}

/**
 * 门店列表查询参数
 */
export interface StoreListParams {
  /** 商品类型 */
  productType?: string;
  /** 结算单类型 */
  settlementType?: SettlementType;
  /** 搜索关键词 (门店名称) */
  keyword?: string;
  /** 排序字段 */
  sortBy?: 'salesAmount' | 'salesCount' | 'name' | 'lastSaleTime';
  /** 排序方向 */
  sortOrder?: 'asc' | 'desc';
  /** 分页页码 */
  page?: number;
  /** 分页大小 */
  pageSize?: number;
}

/**
 * 门店列表响应
 */
export interface StoreListResponse {
  /** 门店数据列表 */
  data: StoreData[];
  /** 总条数 */
  total: number;
  /** 门店总数 */
  storeCount: number;
  /** 销售总金额 */
  totalSalesAmount: number;
}
