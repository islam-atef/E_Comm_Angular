import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNewPage } from './create-new-page';

describe('CreateNewPage', () => {
  let component: CreateNewPage;
  let fixture: ComponentFixture<CreateNewPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateNewPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateNewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
