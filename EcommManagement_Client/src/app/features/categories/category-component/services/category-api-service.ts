import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from '../../../../../environments/environment.development';
import {
  ICategory,
  ICategoryWithProducts,
  ICreateCategory,
} from '../../../../shared/models/ICategory';

@Injectable({
  providedIn: 'root',
})
export class CategoryApiService {
  constructor(private http: HttpClient) {}

  private readonly baseUrl = environment.CategoryUrl;

  getAllCategories() {
    return this.http.get<ICategory[]>(`${this.baseUrl}GetAllCategories`);
  }

  getAllCategoriesWithProducts() {
    return this.http.get<ICategoryWithProducts[]>(
      `${this.baseUrl}GetAllCategoriesWithProducts`
    );
  }

  getCategoryById(categoryId: number) {
    return this.http.get<ICategory>(
      `${this.baseUrl}GetCategoryById/${categoryId}`
    );
  }

  createCategory(categoryData: ICreateCategory) {
    return this.http.post(`${this.baseUrl}AddNewCategory`, categoryData);
  }

  updateCategory(categoryData: ICategory) {
    return this.http.put(`${this.baseUrl}UpdateCategory`, categoryData);
  }

  deleteCategory(categoryId: number) {
    return this.http.delete(`${this.baseUrl}DeleteCategory`, {
      params: { id: categoryId },
    });
  }
}
