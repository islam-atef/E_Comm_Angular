import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category-service';
import { CategoryApiService } from '../../services/category-api-service';
import {
  ICategory,
  ICategoryWithProducts,
} from '../../../../../shared/models/ICategory';
import { GetByidPage } from '../get-byid-page/get-byid-page';
import { UpdatePage } from '../update-page/update-page';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-get-all-page',
  imports: [FormsModule, GetByidPage, UpdatePage],
  templateUrl: './get-all-page.html',
  styleUrl: './get-all-page.css',
})
export class GetAllPage implements OnInit {
  categories: ICategoryWithProducts[] = [];
  categoryCount: number = 0;
  selectedCategory: ICategoryWithProducts | null = null;
  select_action: string = 'info';
  constructor(private categoryApiService: CategoryApiService) {}

  ngOnInit() {
    this.getAllCategories();
  }

  private getAllCategories() {
    this.categoryApiService.getAllCategoriesWithProducts().subscribe({
      next: (data: ICategoryWithProducts[]) => {
        this.categories = data;
        this.categoryCount = data.length;
        this.selectedCategory = this.categories[0];
        this.select_action = 'info';
      },
      error: (error: any) => console.error('Error fetching categories:', error),
    });
  }

  onActionSuccess($event: string) {
    this.getAllCategories();
  }

  selectCategory(category: ICategoryWithProducts) {
    console.log('Selected category:', category);
    this.selectedCategory = category;
  }

  selectAction(action: string) {
    this.select_action = action;
  }

  searchByName(name: string) {
    console.log(name);
    this.selectedCategory =
      this.categories.find((c) =>
        c.name.toLowerCase().includes(name.toLowerCase())
      ) || null;
  }
}
