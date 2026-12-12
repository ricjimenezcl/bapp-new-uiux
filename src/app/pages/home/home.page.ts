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
import { register } from 'swiper/element';
import { IonicSlides } from '@ionic/angular';

register();
@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  swiperModules = [IonicSlides];
  constructor(
    public util: UtilService
  ) { }

  ngOnInit() {
  }

  onPage(name: string) {
    this.util.navigateToPage(name);
  }

  onCategory(name: string) {
    const param: NavigationExtras = {
      queryParams: {
        name: name
      }
    }
    this.util.navigateToPage('service-by-category', param);
  }

  onPopular() {
    this.util.navigateToPage('popular-services');
  }

  onServiceDetails(name: String) {
    const param: NavigationExtras = {
      queryParams: {
        name: name
      }
    };
    this.util.navigateToPage('service-details', param);
  }

}
