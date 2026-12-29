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
      'camera-outline': cameraOutline,
      heart,
      'heart-outline': heartOutline,
      'map-outline': mapOutline,
      'notifications-outline': notificationsOutline,
      'restaurant-outline': restaurantOutline,
      'search-outline': searchOutline,
      'share-social-outline': shareSocialOutline,
      'sparkles-outline': sparklesOutline,
      'time-outline': timeOutline,
      'people-outline': peopleOutline
    });
  }
}
