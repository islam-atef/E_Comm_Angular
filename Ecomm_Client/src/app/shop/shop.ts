import { Component, ElementRef, OnInit } from '@angular/core';
import { ShopServes } from './shop-serves';
import { IProduct } from '../shared/Models/IProduct';
import { IPagination } from '../shared/Models/Pagination';
import { ICategory } from '../shared/Models/ICategory';
import { ProductParams } from '../shared/Models/productParams';
import { ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-shop',
  standalone: false,
  templateUrl: './shop.html',
  styleUrls: ['./shop.scss'],
})
export class Shop implements OnInit {
  constructor(
    private shopServes: ShopServes,
    private toster: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

  // This method is called when the component is initialized
  ngOnInit(): void {
    // Initialization logic can be added here
    this.productParams.sort = this.SortingOptions[0].value; // Set the default sort option
    this.productParams.pageSize = 3; // Set the default page size

    this.getCategories();
    this.getProducts();
  }

  productParams = new ProductParams();
  products: IProduct[];
  categories: ICategory[];
  @ViewChild('search') searchInput: ElementRef;
  @ViewChild('sortSelect') sort_index: ElementRef;
  totalCount: number;
  showingCount: number;

  // You can add methods to fetch products and categories using the shopServes service
  getProducts() {
    this.shopServes.getProducts(this.productParams).subscribe({
      next: (value: IPagination) => {
        this.products = value.data;
        this.totalCount = value.totalCount;
        this.productParams.pageNumber = value.pageNum;
        this.showingCount =
          (this.productParams.pageNumber - 1) * this.productParams.pageSize +
          this.products.length;
        this.cdr.detectChanges();
        console.log(value.data);
        if (this.products.length === 0) {
          this.toster.info('No products found for the selected criteria.');
        }
      },
    });
  }

  // You can add methods to fetch categories using the shopServes service
  getCategories() {
    this.shopServes.getCategories().subscribe({
      next: (value) => {
        this.categories = value;
        console.log(this.categories);
      },
    });
  }

  // This method is called when a category is selected
  SelectedId(id: number) {
    this.productParams.categoryId = id;
    this.productParams.pageNumber = 1; // Reset to the first page when changing category
    this.getProducts();
  }

  // This is an array of sorting options for the products
  SortingOptions = [
    { name: 'price', value: 'name' },
    { name: 'Price:max-min', value: 'PriceAce' },
    { name: 'Price:min-max', value: 'PriceDce' },
  ];

  // This method is called when the sort option is changed
  sortProducts(sort: Event) {
    this.productParams.sort = (sort.target as HTMLSelectElement).value;
    this.getProducts();
  }

  // This method is called when the search input is changed
  OnSearch(search: string) {
    if (search === '') {
      this.productParams.search = '';
    } else {
      this.productParams.search = search;
      this.getProducts();
    }
  }

  // This method is called when the Reset input is clicked
  ResetValues() {
    this.productParams.categoryId = null;
    this.productParams.sort = this.SortingOptions[0].value;
    this.productParams.search = '';

    this.searchInput.nativeElement.value = '';
    this.sort_index.nativeElement.value = this.productParams.sort;
    this.getProducts();
  }

  OnPageChange(event: any) {
    this.productParams.pageNumber = event;
    this.getProducts();
  }
}
