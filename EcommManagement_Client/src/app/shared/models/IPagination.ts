export interface IPagination<T> {
  pageNum: number;
  pageSize: number;
  totalCount: number;
  data: T[];
}
