/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UtilService } from 'src/app/services/util.service';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import Swiper from 'swiper';
import { register } from 'swiper/element';
import { IonicSlides } from '@ionic/angular';

register();
@Component({
  selector: 'app-service-details',
  templateUrl: './service-details.page.html',
  styleUrls: ['./service-details.page.scss'],
  standalone: false,
})
export class ServiceDetailsPage implements OnInit {
  @ViewChild("swiper") swiper?: ElementRef<{ swiper: Swiper }>;
  swiperModules = [IonicSlides];
  activeIndex: any = 0;
  name: any = '';
  service: any = '';
  rate: any = '';
  constructor(
    public util: UtilService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((data: any) => {
      console.log(data);
      if (data && data.name) {
        const info = this.util.userList.filter(x => x.name == data.name);
        console.log(info);
        if (info && info.length > 0) {
          this.name = info[0].name;
          this.service = info[0].service;
          this.rate = info[0].rate;
        }
      }
    });
  }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
  }

  changed() {
    this.activeIndex = this.swiper?.nativeElement.swiper.activeIndex;
  }

  onBookService() {
    const param: NavigationExtras = {
      queryParams: {
        name: this.service
      }
    };
    this.util.navigateToPage('book-service', param);
  }

}
