/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SuccessPaymentPage } from './success-payment.page';

describe('SuccessPaymentPage', () => {
  let component: SuccessPaymentPage;
  let fixture: ComponentFixture<SuccessPaymentPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessPaymentPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
