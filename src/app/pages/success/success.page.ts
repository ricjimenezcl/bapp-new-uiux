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
  selector: 'app-success',
  templateUrl: './success.page.html',
  styleUrls: ['./success.page.scss'],
  standalone: false,
})
export class SuccessPage implements OnInit {
  constructor(
    private modalController: ModalController
  ) {
    setTimeout(() => {
      this.modalController.dismiss();
    }, 2000);
  }

  ngOnInit() {
  }

}
