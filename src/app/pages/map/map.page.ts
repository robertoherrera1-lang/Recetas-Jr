import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GoogleMap } from '@capacitor/google-maps';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { environment } from '../../../environments/environment';

interface RecipeMarker {
  title: string;
  description: string;
  position: { lat: number; lng: number };
}

@Component({
  selector: 'app-map-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './map.page.html',
  styleUrl: './map.page.scss'
})
export class MapPage implements AfterViewInit, OnDestroy {
  @ViewChild('mapElement')
  private mapElement?: ElementRef<HTMLElement>;

  private map?: GoogleMap;

  readonly hasApiKey = Boolean(
    environment.googleMapsApiKey
      && !environment.googleMapsApiKey.startsWith('REEMPLAZA_')
  );

  mapReady = false;
  mapMessage = this.hasApiKey
    ? 'Conectando con Google Maps...'
    : 'Agrega tu clave de Google Maps en src/environments/environment.ts.';

  readonly center = { lat: 19.4326, lng: -99.1332 };
  readonly zoom = 5;

  private readonly markers: RecipeMarker[] = [
    {
      title: 'Ciudad de México',
      description: 'Punto de referencia gastronómica.',
      position: { lat: 19.4326, lng: -99.1332 }
    },
    {
      title: 'Puebla',
      description: 'Tradición culinaria poblana.',
      position: { lat: 19.0414, lng: -98.2063 }
    },
    {
      title: 'Oaxaca',
      description: 'Cocina tradicional oaxaqueña.',
      position: { lat: 17.0732, lng: -96.7266 }
    }
  ];

  async ngAfterViewInit(): Promise<void> {
    if (!this.hasApiKey || !this.mapElement) {
      return;
    }

    try {
      const map = await GoogleMap.create({
        id: 'recetas-jr-map',
        element: this.mapElement.nativeElement,
        apiKey: environment.googleMapsApiKey,
        config: {
          center: this.center,
          zoom: this.zoom
        }
      });

      this.map = map;

      for (const marker of this.markers) {
        await map.addMarker({
          coordinate: marker.position,
          title: marker.title,
          snippet: marker.description
        });
      }

      this.mapReady = true;
      this.mapMessage = 'Mapa conectado. Selecciona un marcador para ver su descripción.';
    } catch (error) {
      this.mapMessage = error instanceof Error
        ? error.message
        : 'No se pudo inicializar Google Maps. Revisa la clave y las APIs habilitadas.';
    }
  }

  ngOnDestroy(): void {
    void this.map?.destroy();
  }
}
