export interface IAddress {
  id: number;
  country: string;
  state: string;
  city: string;
  writenAddress: string;
  zipCode: string;
}

export interface IOrderAddress {
  country: string;
  state: string;
  city: string;
  writenAddress: string;
  zipCode: string;
}

export interface IUpdatedAddress {
  Index: number;
  country: string;
  state: string;
  city: string;
  writenAddress: string;
  zipCode: string;
}
