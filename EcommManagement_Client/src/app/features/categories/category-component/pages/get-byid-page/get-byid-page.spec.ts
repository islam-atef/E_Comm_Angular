import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetByidPage } from './get-byid-page';

describe('GetByidPage', () => {
  let component: GetByidPage;
  let fixture: ComponentFixture<GetByidPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetByidPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetByidPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
