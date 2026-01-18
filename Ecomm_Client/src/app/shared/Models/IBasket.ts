import { IBasketItem } from './IBaskeItem';
import { v4 as uuidv4 } from 'uuid';

export interface IBasket {
  id: string;
  clientSecret: string;
  items: IBasketItem[];
}

export class _Basket_ implements IBasket {
  clientSecret: string = '';
  id = uuidv4(); // Generate a unique ID for the basket
  items: IBasketItem[] = [];
}
