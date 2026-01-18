import { Component, inject, Input, OnChanges, output } from '@angular/core';
import {
  ICategory,
  ICategoryWithProducts,
} from '../../../../../shared/models/ICategory';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryApiService } from '../../services/category-api-service';

@Component({
  selector: 'app-update-page',
  imports: [ReactiveFormsModule],
  templateUrl: './update-page.html',
  styleUrl: './update-page.css',
})
export class UpdatePage implements OnChanges {
  private formBuilder = inject(FormBuilder);
  private categoryApiService = inject(CategoryApiService);

  @Input() category: ICategoryWithProducts | null = null;
  updateFlag = output<string>();

  updateFormGroup = this.formBuilder.group({
    id: [this.category?.id || '', Validators.required],
    name: [this.category?.name || '', Validators.required],
    description: [this.category?.description || '', Validators.required],
  });

  ngOnChanges() {
    if (this.category) {
      this.updateFormGroup.setValue({
        id: this.category.id,
        name: this.category.name,
        description: this.category.description,
      });
    }
  }

  updateCategory() {
    if (this.updateFormGroup.valid) {
      const updatedCategory = this.updateFormGroup.value as ICategory;
      console.log(updatedCategory);
      // Call the service to update the category
      this.categoryApiService.updateCategory(updatedCategory).subscribe({
        next: (response) => {
          console.log(response);
          this.updateFlag.emit('updated');
        },
        error: (error) => {
          console.error(error);
        },
      });
    }
  }
}
