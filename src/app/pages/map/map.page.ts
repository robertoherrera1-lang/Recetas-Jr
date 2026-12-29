import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GoogleMap, MapMarker } from '@angular/google-maps';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { GoogleMapsLoaderService } from '../../services/google-maps-loader.service';

interface RecipeMarker {
  title: string;
  position: google.maps.LatLngLiteral;
}

@Component({
  selector: 'app-map-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    GoogleMap,
    MapMarker,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './map.page.html',
  styleUrl: './map.page.scss'
})
export class MapPage implements OnInit {
  mapReady = false;
  mapMessage = 'Configura tu clave de Google Maps para mostrar el mapa.';
  readonly center: google.maps.LatLngLiteral = { lat: 19.4326, lng: -99.1332 };
  readonly zoom = 5;
  readonly markers: RecipeMarker[] = [
    { title: 'Recetas destacadas · Ciudad de México', position: { lat: 19.4326, lng: -99.1332 } },
    { title: 'Recetas destacadas · Puebla', position: { lat: 19.0414, lng: -98.2063 } },
    { title: 'Recetas destacadas · Oaxaca', position: { lat: 17.0732, lng: -96.7266 } }
  ];

  constructor(private readonly mapsLoader: GoogleMapsLoaderService) {}

  async ngOnInit(): Promise<void> {
    try {
      this.mapReady = await this.mapsLoader.load();
      if (this.mapReady) {
        this.mapMessage = 'Explora algunos puntos de referencia gastronómica en México.';
      }
    } catch (error) {
      this.mapMessage = error instanceof Error
        ? error.message
        : 'No se pudo cargar Google Maps.';
    }
  }
}
