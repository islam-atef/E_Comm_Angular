import { IProduct } from './IProduct';
export interface IPagination {
  pageNum: number
  pageSize: number
  totalCount: number
  data: IProduct[]
}

