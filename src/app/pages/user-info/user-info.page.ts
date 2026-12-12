/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.page.html',
  styleUrls: ['./user-info.page.scss'],
  standalone: false,
})
export class UserInfoPage implements OnInit {
  constructor(
    public util: UtilService,
  ) { }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
  }

  async onPin() {
    this.util.navigateToPage('pin');
  }

}
