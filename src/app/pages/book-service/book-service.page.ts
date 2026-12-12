/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-book-service',
  templateUrl: './book-service.page.html',
  styleUrls: ['./book-service.page.scss'],
  standalone: false,
})
export class BookServicePage implements OnInit {
  name: any = '';
  constructor(
    public util: UtilService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((data: any) => {
      console.log(data);
      if (data && data.name) {
        this.name = data.name;
      }
    });
  }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
  }

  saveCartAction(index: any, item: any, action: any) {
    console.log(index);
    console.log(item);
    console.log(action);
    if (this.util.serviceList[index].quantity == 0) {
      if (action == 'add') {
        this.util.serviceList[index].quantity = 1;
      }
    } else if (this.util.serviceList[index].quantity > 0 && action == 'add') {
      this.add(item, index);
    } else if (this.util.serviceList[index].quantity > 0 && action == 'remove') {
      this.remove(item, index);
    }
  }

  add(product: any, index: any) {
    console.log(product);
    if (this.util.serviceList[index].quantity > 0) {
      this.util.serviceList[index].quantity = this.util.serviceList[index].quantity + 1;
    }
  }

  remove(product: any, index: any) {
    console.log(product, index);
    if (this.util.serviceList[index].quantity == 1) {
      this.util.serviceList[index].quantity = 0;
    } else {
      this.util.serviceList[index].quantity = this.util.serviceList[index].quantity - 1;
    }
  }

  getTotal() {
    const items = this.util.serviceList.filter(x => x.quantity > 0);
    return items.map(a => a.quantity).reduce((partialSum, a) => partialSum + a, 0) * 5;
  }

  onSlot() {
    this.util.navigateToPage('select-slot');
  }

}
