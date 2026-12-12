/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-remove-bookmark',
  templateUrl: './remove-bookmark.page.html',
  styleUrls: ['./remove-bookmark.page.scss'],
  standalone: false,
})
export class RemoveBookmarkPage implements OnInit {
  cover: any = '';
  name: any = '';
  service: any = '';
  rate: any = '';
  total_rate: any = '';
  constructor(
    public util: UtilService,
    private modalController: ModalController,
    private navParam: NavParams
  ) {
    const id = this.navParam.get('value');
    const info = this.util.userList[id];
    console.log(info);
    if (info && info.name) {
      this.name = info.name;
      this.cover = info.image;
      this.service = info.service;
      this.rate = info.rate;
      this.total_rate = info.total_rate;
    }
  }

  ngOnInit() {
  }

  dismiss() {
    this.modalController.dismiss();
  }

}
