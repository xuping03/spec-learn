import request from '@/utils/request';
import type { StoreData, StoreListParams, StoreListResponse } from '@/types/store';

/**
 * 获取门店列表
 */
export const getStoreList = async (
  params: StoreListParams
): Promise<StoreListResponse> => {
  return request.get('/stores', { params });
};

/**
 * 获取门店详情
 */
export const getStoreDetail = async (storeId: string): Promise<StoreData> => {
  return request.get(`/stores/${storeId}`);
};
