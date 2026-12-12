/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { UtilService } from 'src/app/services/util.service';
import { NavigationExtras } from '@angular/router';
import * as moment from 'moment';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
  standalone: false,
})
export class CalendarPage implements OnInit {
  show: boolean = false;
  constructor(
    public util: UtilService
  ) { }

  ngOnInit() {
  }

  change(event: any) {
    console.log(event);
    const selected = parseInt(moment(event.detail.value).format('DD'));
    console.log(selected);
    if (selected % 2 == 0) {
      this.show = true;
    } else {
      this.show = false;
    }
  }

  onInbox(index: number, name: any) {
    const param: NavigationExtras = {
      queryParams: {
        id: index
      }
    };
    this.util.navigateToPage('chats', param);
  }

}
