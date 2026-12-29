import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  cameraOutline,
  heart,
  heartOutline,
  mapOutline,
  notificationsOutline,
  restaurantOutline,
  searchOutline,
  shareSocialOutline,
  sparklesOutline,
  timeOutline,
  peopleOutline
} from 'ionicons/icons';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: '<ion-app><ion-router-outlet /></ion-app>'
})
export class AppComponent {
  constructor() {
    addIcons({
      cameraOutline,
      heart,
      heartOutline,
      mapOutline,
      notificationsOutline,
      restaurantOutline,
      searchOutline,
      shareSocialOutline,
      sparklesOutline,
      timeOutline,
      peopleOutline
    });
  }
}
