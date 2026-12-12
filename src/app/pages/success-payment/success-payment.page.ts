/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-payment',
  templateUrl: './success-payment.page.html',
  styleUrls: ['./success-payment.page.scss'],
  standalone: false,
})
export class SuccessPaymentPage implements OnInit {
  constructor(
    private modalController: ModalController
  ) { }

  ngOnInit() {
  }

  onPage(name: any) {
    this.modalController.dismiss(name, 'ok');
  }

}
