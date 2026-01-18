import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsByIdComponent } from './products-by-id-component';

describe('ProductsByIdComponent', () => {
  let component: ProductsByIdComponent;
  let fixture: ComponentFixture<ProductsByIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsByIdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsByIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
