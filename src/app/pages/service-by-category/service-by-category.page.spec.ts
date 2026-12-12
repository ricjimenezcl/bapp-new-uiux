/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServiceByCategoryPage } from './service-by-category.page';

describe('ServiceByCategoryPage', () => {
  let component: ServiceByCategoryPage;
  let fixture: ComponentFixture<ServiceByCategoryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ServiceByCategoryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
