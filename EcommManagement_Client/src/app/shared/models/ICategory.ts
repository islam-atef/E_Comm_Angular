import { ICategoryProduct } from './IProduct';

export interface ICategory {
  id: number;
  name: string;
  description?: string;
}

export interface ICategoryWithProducts {
  id: number;
  name: string;
  description: string;
  products?: ICategoryProduct[];
}

export interface ICreateCategory {
  name: string;
  description?: string;
}
