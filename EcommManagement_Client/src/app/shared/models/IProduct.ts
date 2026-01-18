export interface ICategoryProduct {
  id: number;
  name: string;
}

export interface IProduct {
  id: number;
  name: string;
  description: string;
  oldPrice: number;
  newPrice: number;
  categoryName: string;
  Images: IProductComingImages[];
}

export interface IProductComingImages {
  imageName: string;
  productId: number;
}

export interface IProductParams {
  sort: string;
  categoryId: number;
  search: string;
  pageSize: number;
  pageNum: number;
}

export interface IGetAllResult {
  products: IProduct[];
  totalPageCount: number;
}
