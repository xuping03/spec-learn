import type { SettlementType } from './grouped';

export interface Order {
  id: string;
  userId: string;
  orderNo: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  paymentMethod?: string;
  shippingAddress: Address;
  createdAt: string;
  paidAt?: string;
  /** 结算单类型 */
  settlementType?: SettlementType;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface Address {
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
}

export interface CreateOrderParams {
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Address;
  paymentMethod: string;
}
