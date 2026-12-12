/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-promo-codes',
  templateUrl: './promo-codes.page.html',
  styleUrls: ['./promo-codes.page.scss'],
  standalone: false,
})
export class PromoCodesPage implements OnInit {
  selected: any = '';
  constructor(
    private modalController: ModalController,
    public util: UtilService
  ) { }

  ngOnInit() {
  }

  close(action: string) {
    this.modalController.dismiss(this.selected, action);
  }

}
