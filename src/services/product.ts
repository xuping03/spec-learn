import request from '@/utils/request';
import type {
  Product,
  ProductListParams,
  ProductListResponse,
} from '@/types/product';
import type { GroupedListParams, GroupedListResponse } from '@/types/grouped';

/**
 * 获取商品列表
 */
export const getProducts = async (
  params: ProductListParams
): Promise<ProductListResponse> => {
  return request.get('/products', { params });
};

/**
 * 获取分组商品列表
 */
export const getGroupedProducts = async (
  params?: GroupedListParams
): Promise<GroupedListResponse<Product>> => {
  return request.get('/products/grouped', {
    params: {
      groupBy: 'category,settlementType',
      aggregate: true,
      ...params,
    },
  });
};

/**
 * 获取商品详情
 */
export const getProductDetail = async (id: string): Promise<Product> => {
  return request.get(`/products/${id}`);
};

/**
 * 获取推荐商品
 */
export const getRecommendProducts = async (): Promise<Product[]> => {
  return request.get('/products/recommend');
};

/**
 * 获取热销商品
 */
export const getHotProducts = async (): Promise<Product[]> => {
  return request.get('/products/hot');
};
