import request from '@/utils/request';
import type { Order, CreateOrderParams } from '@/types/order';
import type { GroupedListParams, GroupedListResponse } from '@/types/grouped';

/**
 * 创建订单
 */
export const createOrder = async (data: CreateOrderParams): Promise<Order> => {
  const orderNo = 'ORD' + Date.now();
  const order = {
    ...data,
    orderNo,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  return request.post('/orders', order);
};

/**
 * 获取订单详情
 */
export const getOrderDetail = async (orderId: string): Promise<Order> => {
  return request.get(`/orders/${orderId}`);
};

/**
 * 获取订单列表
 */
export const getOrderList = async (): Promise<Order[]> => {
  return request.get('/orders');
};

/**
 * 获取分组订单列表
 */
export const getGroupedOrders = async (
  params?: GroupedListParams
): Promise<GroupedListResponse<Order>> => {
  return request.get('/orders/grouped', {
    params: {
      groupBy: 'category,settlementType',
      aggregate: true,
      ...params,
    },
  });
};

/**
 * 取消订单
 */
export const cancelOrder = async (orderId: string): Promise<void> => {
  return request.patch(`/orders/${orderId}`, { status: 'cancelled' });
};
