import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GoogleMapsLoaderService {
  private loading?: Promise<boolean>;

  load(): Promise<boolean> {
    const apiKey = environment.googleMapsApiKey;

    if (!apiKey || apiKey.startsWith('REEMPLAZA_')) {
      return Promise.resolve(false);
    }

    if (this.mapsAreAvailable()) {
      return Promise.resolve(true);
    }

    if (this.loading) {
      return this.loading;
    }

    this.loading = new Promise<boolean>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(this.mapsAreAvailable());
      script.onerror = () => reject(new Error('No se pudo cargar Google Maps. Revisa la API key y la API habilitada.'));
      document.head.appendChild(script);
    });

    return this.loading;
  }

  private mapsAreAvailable(): boolean {
    return typeof window !== 'undefined'
      && !!(window as Window & { google?: { maps?: unknown } }).google?.maps;
  }
}
