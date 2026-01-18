import {
  Component,
  ChangeDetectorRef,
  OnInit,
  Output,
  EventEmitter,
} from '@angular/core';
import { Shop } from '../shop';
import { ShopServes } from '../shop-serves';
import { IProduct } from '../../shared/Models/IProduct';
import { ActivatedRoute, OnSameUrlNavigation } from '@angular/router';
import { BasketService } from '../../basket/basket-services';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails implements OnInit {
  constructor(
    private ShopServes: ShopServes,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private _BasketServices: BasketService
  ) {}
  // Declare a product variable to hold the product details
  product: IProduct;
  mainImage: string;
  quantity: number = 1;
  // This method is called when the component is initialized
  ngOnInit(): void {
    this.LoadProduct();
  }

  /**
   * This function is triggered when the quantity input value changes.
   */
  onQuantityChange() {}

  /**
   * Sets the basket value by adding the current product to the basket with a quantity of 1
   */
  SetBasketValue() {
    console.log(this.quantity);
    // Add the current product to the basket with a quantity of 1
    this._BasketServices.AddProductToBasket(this.product, this.quantity);
  }

  /**
   * Fetches the product details using the ShopServes service
   */
  LoadProduct() {
    // Get the product id from the route parameters
    const id = parseInt(this.route.snapshot.paramMap.get('id'));

    // Fetch the product details using the ShopServes service
    this.ShopServes.getProductById(id).subscribe({
      next: (product: IProduct) => {
        // Update the component's product property with the fetched product
        this.product = product;

        // Set the main image to the first image in the product's images array
        this.mainImage = this.product.images[0].imageName;

        // Trigger change detection to update the component's UI
        this.cdr.detectChanges();

        // Log the product to the console for debugging purposes
        console.log(this.product);
      },
    });
  }

  /**
   * Updates the main image based on the clicked preview image.
   * This method is triggered when a preview image is clicked by the user.
   * It sets the main image to the provided image name and updates the UI.
   * @param imageName - The name of the image to be displayed as the main image.
   */
  mainImageChange(imageName: string) {
    // Set the main image to the selected preview image's name
    this.mainImage = imageName;

    // Trigger change detection to reflect the changes in the UI
    this.cdr.detectChanges();
  }

  calculateDiscountedPrice(oldPrice: number, newPrice: number): number {
    return parseFloat(
      Math.round(((oldPrice - newPrice) / oldPrice) * 100).toFixed(1)
    );
  }
}
