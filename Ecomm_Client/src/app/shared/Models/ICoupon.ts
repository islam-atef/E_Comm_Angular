export interface ICoupon {
  id: number;
  couponCode: string;
  usedCount: number;
  discountAmount: number;
  products: CouponProduct[];
}

export interface CouponProduct {
  id: number;
}

export interface IOrderItemCoupon {
  couponCode: string;
  discountAmount: number;
}
