import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { IProduct, IProductParams } from '../../../shared/models/IProduct';
import { IPagination } from '../../../shared/models/IPagination';

@Injectable({
  providedIn: 'root',
})
export class ProductApiService {
  constructor(private http: HttpClient) {}
  baseUrl = environment.ProductUrl;

  getAllProducts(productParams: IProductParams) {
    let parameters = new HttpParams();
    if (productParams.categoryId) {
      parameters = parameters.append('CategoryId', productParams.categoryId);
    }
    if (productParams.sort) {
      parameters = parameters.append('Sort', productParams.sort);
    }
    if (productParams.search) {
      parameters = parameters.append('search', productParams.search);
    }
    parameters = parameters.append('pagesize', productParams.pageSize);
    parameters = parameters.append('pageNum', productParams.pageNum);

    console.log(`parameters are ${JSON.stringify(productParams)}`);

    return this.http.get<IPagination<IProduct>>(
      `${this.baseUrl}GetAllProducts/`,
      {
        params: parameters,
      }
    );
  }

  getProductById(id: number) {
    return this.http.get(`${this.baseUrl}products/${id}`);
  }

  deleteProductById(id: number) {
    return this.http.delete(`${this.baseUrl}products/${id}`);
  }

  addProduct(product: any) {
    return this.http.post(`${this.baseUrl}products`, product);
  }

  updateProduct(product: any) {
    return this.http.put(`${this.baseUrl}products`, product);
  }
}
