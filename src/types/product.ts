import type { SettlementType } from './grouped';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  stock: number;
  sales: number;
  rating: number;
  tags?: string[];
  /** 结算单类型 */
  settlementType?: SettlementType;
}

export interface ProductListParams {
  category?: string;
  keyword?: string;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: string;
  page?: number;
  pageSize?: number;
}

export interface ProductListResponse {
  data: Product[];
  total: number;
}
