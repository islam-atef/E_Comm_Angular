import { ICoupon } from './ICoupon';

export interface IBasketItem {
  id: number;
  quantity: number;
  image: string;
  productName: string;
  price: number;
  category: string;
  coupon: ICoupon;
}
