import { Component, inject, Input, output } from '@angular/core';
import { ICategoryWithProducts } from '../../../../../shared/models/ICategory';
import { CategoryApiService } from '../../services/category-api-service';

@Component({
  selector: 'app-get-byid-page',
  imports: [],
  templateUrl: './get-byid-page.html',
  styleUrl: './get-byid-page.css',
})
export class GetByidPage {
  private categoryApiService = inject(CategoryApiService);

  @Input() category: ICategoryWithProducts | null = null;
  deleteFlag = output<string>();

  deleteCategory(arg0: number | undefined) {
    this.categoryApiService.deleteCategory(arg0 || 0).subscribe({
      next: (response) => {
        console.log(response);
        this.deleteFlag.emit('deleted');
      },
      error: (error) => {
        console.error(error);
      },
    });
  }
}
