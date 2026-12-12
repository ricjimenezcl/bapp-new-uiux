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
import { PromoCodesPage } from '../promo-codes/promo-codes.page';

@Component({
  selector: 'app-select-slot',
  templateUrl: './select-slot.page.html',
  styleUrls: ['./select-slot.page.scss'],
  standalone: false,
})
export class SelectSlotPage implements OnInit {
  slotList: any[] = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "01:00",
    "01:30",
    "02:00",
    "02:30",
    "03:00",
    "03:30",
    "04:00"
  ];
  selected: any = '';
  hours: any = 0;

  selectedPromo: any = '';
  constructor(
    public util: UtilService,
    private modalController: ModalController
  ) { }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
  }

  save(save: any) {
    this.selected = save;
  }

  saveCartAction(action: any) {
    console.log(action);
    if (this.hours == 0) {
      if (action == 'add') {
        this.hours = 1;
      }
    } else if (this.hours > 0 && action == 'add') {
      this.add();
    } else if (this.hours > 0 && action == 'remove') {
      this.remove();
    }
  }

  add() {
    if (this.hours > 0) {
      this.hours = this.hours + 1;
    }
  }

  remove() {
    if (this.hours == 1) {
      this.hours = 0;
    } else {
      this.hours = this.hours - 1;
    }
  }

  onLocation() {
    this.util.navigateToPage('select-location');
  }

  async presentModal() {
    const modal = await this.modalController.create({
      component: PromoCodesPage,
      componentProps: { value: this.selectedPromo }
    });
    modal.onDidDismiss().then((data) => {
      console.log(data);
      if (data && data.data && data.role && data.role == 'ok') {
        this.selectedPromo = data.data;
      }
    });
    await modal.present();
  }

}
