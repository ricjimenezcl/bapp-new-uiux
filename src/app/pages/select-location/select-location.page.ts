/*
  Authors : initappz (Rahul Jograna)
  Website : https://initappz.com/
  App Name : HandyService CleanIT This App Template Source code is licensed as per the
  terms found in the Website https://initappz.com/license
  Copyright and Good Faith Purchasers © 2025-present initappz.
*/
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UtilService } from 'src/app/services/util.service';
declare var google: any;

@Component({
  selector: 'app-select-location',
  templateUrl: './select-location.page.html',
  styleUrls: ['./select-location.page.scss'],
  standalone: false,
})
export class SelectLocationPage implements OnInit {
  @ViewChild('map', { static: true }) mapElement!: ElementRef;
  loader: boolean = false
  constructor(
    public util: UtilService
  ) {
    setTimeout(() => {
      this.loader = true;
      setTimeout(() => {
        this.getULocation();
      }, 1000);
    }, 2000);
  }

  getULocation() {
    let map: { mapTypes: { set: (arg0: string, arg1: any) => void; }; setMapTypeId: (arg0: string) => void; };
    var centerCords = {
      lat: 21.5346,
      lng: 71.8275
    };
    initMap();
    function addMarker() {
      const userIcon = {
        url: 'assets/images/avatar/2.jpg',
        scaledSize: new google.maps.Size(40, 40), // scaled size
        origin: new google.maps.Point(0, 0), // origin
        anchor: new google.maps.Point(0, 0) // anchor
      }

      const marker = new google.maps.Marker({
        position: centerCords,
        map: map,
        animation: google.maps.Animation.DROP,
        icon: userIcon,
      });
    }

    function initMap() {
      var style = [
        {
          featureType: 'all',
          elementType: 'all',
          stylers: [
            { saturation: -100 }
          ]
        }
      ];

      var mapOptions = {
        zoom: 10,
        scaleControl: false,
        streetViewControl: false,
        zoomControl: false,
        overviewMapControl: false,
        center: centerCords,
        mapTypeControl: false,
        mapTypeControlOptions: {
          mapTypeIds: [google.maps.MapTypeId.ROADMAP, 'nepate']
        },
        disableDefaultUI: true
      }

      map = new google.maps.Map(document.getElementById('map'), mapOptions);
      var mapType = new google.maps.StyledMapType(style, { name: 'Grayscale' });
      map.mapTypes.set('nepate', mapType);
      map.setMapTypeId('nepate');
      addMarker();
    }

  }

  ngOnInit() {
  }

  onBack() {
    this.util.onBack();
  }

  onPayment() {
    this.util.navigateToPage('payments');
  }

}
