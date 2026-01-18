import { IOrderAddress } from './IAddress';
import { IOrderItemCoupon } from './ICoupon';

export interface ICreateOrder {
  basketId: string;
  addressId: number;
  delivary: OrderDelivaryDetailDTO;
  paymentMethod: number;
}

export interface IOrder {
  orderId: number;
  orderDate: Date;
  orderStatus: string;

  buyerName: string;
  buyerPhoneNumber: string;

  shippingAddress: IOrderAddress;

  orderDelivaryCompany: string;

  orderItems: IOrderItem[];

  buyerPaymentMethod: string;
  orderPaymentStatus: string;

  subtotal: number;
  deliveryCost: number;
  total: number;
}

export interface IOrderItem {
  id: number;
  productName: string;
  quantity: number;
  price: number;
  image: string;
  coupon: IOrderItemCoupon;
}

export interface IOrders {
  orderId: number;
  orderDate: Date;
  orderStatus: string;
  subtotal: number;
  deliveryCost: number;
  total: number;
}

export class IOrderStatus {
  orderId: number = 0;
  orderStatus: string = '';
  deliveryStatus: string = '';
  paymentStatus: string = '';
}

export class OrderDelivaryDetailDTO {
  DeliveryMethod: number;
  DeliveryInstruction: string;

  constructor(DeliveryMethod: number, DeliveryInstruction: string) {
    this.DeliveryMethod = DeliveryMethod;
    this.DeliveryInstruction = DeliveryInstruction;
  }
}
