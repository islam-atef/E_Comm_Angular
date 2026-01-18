import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { categoryRoutesResolver } from './category-routes-resolver';

describe('categoryRoutesResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => categoryRoutesResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
