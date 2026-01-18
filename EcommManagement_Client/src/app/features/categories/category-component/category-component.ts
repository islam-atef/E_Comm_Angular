import { Component } from '@angular/core';
import { CategorySidebar } from './ui/category-sidebar/category-sidebar';
import { RouterOutlet } from '@angular/router';
import { GetAllPage } from './pages/get-all-page/get-all-page';
import { CreateNewPage } from './pages/create-new-page/create-new-page';

@Component({
  selector: 'app-category-component',
  imports: [CategorySidebar, RouterOutlet],
  templateUrl: './category-component.html',
  styleUrl: './category-component.css',
})
export class CategoryComponent {}
