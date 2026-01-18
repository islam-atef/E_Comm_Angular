import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryApiService } from '../../services/category-api-service';
import { ICreateCategory } from '../../../../../shared/models/ICategory';

@Component({
  selector: 'app-create-new-page',
  imports: [ReactiveFormsModule],
  templateUrl: './create-new-page.html',
  styleUrl: './create-new-page.css',
})
export class CreateNewPage {
  private formBuilder = inject(FormBuilder);
  private categoryApiService = inject(CategoryApiService);

  AddNewFormGroup = this.formBuilder.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
  });

  AddCategory() {
    const newCategory = this.AddNewFormGroup.value as ICreateCategory;
    this.categoryApiService.createCategory(newCategory).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }
}
