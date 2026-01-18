import { Injectable } from '@angular/core';
import { IProduct } from '../shared/Models/IProduct';
import { IPagination } from '../shared/Models/Pagination';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ICategory } from '../shared/Models/ICategory';
import { ProductParams } from '../shared/Models/productParams';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ShopServes {
  constructor(private http: HttpClient) {}
  GetProductUrl = environment.ProductUrl;
  GetCategoryUrl = environment.CategoryUrl;

  // This method fetches products from the API and logs them to the console
  getProducts(params: ProductParams) {
    let param = new HttpParams();
    if (params.categoryId) {
      param = param.append('CategoryId', params.categoryId);
    }
    if (params.sort) {
      param = param.append('Sort', params.sort);
    }
    if (params.search) {
      param = param.append('search', params.search);
    }
    // Append pagination parameters to the HttpParams object
    param = param.append('pageSize', params.pageSize);
    param = param.append('PageNum', params.pageNumber);
    // The method returns an observable of type IPagination, which contains the product data
    return this.http.get<IPagination>(this.GetProductUrl + 'GetAllProducts/', {
      params: param,
    });
  }
  // This method fetches a product by its ID from the API
  getProductById(id: number) {
    let param = new HttpParams();
    param = param.append('id', id);
    // The method
    return this.http.get<IProduct>(this.GetProductUrl + 'GetProductById/', {
      params: param,
    });
  }
  // This method fetches categories from the API and assigns them to the Categories property
  getCategories() {
    return this.http.get<ICategory[]>(this.GetCategoryUrl + 'GetAllCategories');
  }
}
