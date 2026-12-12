/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { UtilService } from 'src/app/services/util.service';
import { ActivatedRoute, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-service-by-category',
  templateUrl: './service-by-category.page.html',
  styleUrls: ['./service-by-category.page.scss'],
  standalone: false,
})
export class ServiceByCategoryPage implements OnInit {
  name: any = '';
  constructor(
    public util: UtilService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((data: any) => {
      console.log(data);
      this.name = data.name;
    });
  }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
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
