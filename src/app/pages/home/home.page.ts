import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { Camera } from '@capacitor/camera';
import { Share } from '@capacitor/share';
import { Store } from '@ngrx/store';
import {
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import { Observable } from 'rxjs';

import { RECIPES } from '../../data/recipes';
import { Recipe } from '../../models/recipe.model';
import { PushNotificationService } from '../../services/push-notification.service';
import { AppState, selectFavoriteIds, toggleFavorite } from '../../state/favorites.reducer';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonBadge,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonIcon,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePage {
  readonly recipes = RECIPES;
  readonly favoriteIds$: Observable<string[]>;
  searchTerm = '';
  pushToken: string | null = null;
  pushStatus = 'Activa las notificaciones para obtener tu token de Firebase.';
  lastPhotoUrl: string | null = null;
  lastPhotoShareUrl: string | null = null;
  photoStatus = 'Toma una fotografía y compártela desde tu dispositivo.';

  constructor(
    private readonly store: Store<AppState>,
    private readonly pushNotifications: PushNotificationService
  ) {
    this.favoriteIds$ = this.store.select(selectFavoriteIds);
  }

  get filteredRecipes(): Recipe[] {
    const query = this.searchTerm.trim().toLocaleLowerCase('es');
    if (!query) {
      return this.recipes;
    }

    return this.recipes.filter((recipe) =>
      `${recipe.title} ${recipe.category} ${recipe.description}`
        .toLocaleLowerCase('es')
        .includes(query)
    );
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  toggleFavorite(recipeId: string): void {
    this.store.dispatch(toggleFavorite({ recipeId }));
  }

  async shareRecipe(recipe: Recipe): Promise<void> {
    try {
      await Share.share({
        title: recipe.title,
        text: `Prueba esta receta de Recetas Jr: ${recipe.title}. ${recipe.description}`,
        dialogTitle: 'Compartir receta'
      });
    } catch (error) {
      this.pushStatus = this.errorMessage(error, 'No se pudo abrir el menú para compartir.');
    }
  }

  async capturePhoto(): Promise<void> {
    try {
      // takePhoto es la API actual del plugin Camera en Capacitor 9.
      const photo = await Camera.takePhoto({ quality: 90 });

      this.lastPhotoUrl = photo.webPath || photo.uri || null;
      this.lastPhotoShareUrl = photo.uri || photo.webPath || null;
      this.photoStatus = this.lastPhotoShareUrl
        ? 'Fotografía lista. Ya puedes compartirla.'
        : 'La cámara no devolvió una ruta para compartir.';
    } catch (error) {
      this.photoStatus = this.errorMessage(error, 'No se pudo acceder a la cámara.');
    }
  }

  async shareCapturedPhoto(): Promise<void> {
    if (!this.lastPhotoShareUrl) {
      this.photoStatus = 'Primero toma una fotografía.';
      return;
    }

    try {
      const shareOptions = Capacitor.isNativePlatform()
        ? {
            title: 'Mi receta en Recetas Jr',
            text: 'Mira esta fotografía que tomé con Recetas Jr.',
            files: [this.lastPhotoShareUrl],
            dialogTitle: 'Compartir fotografía'
          }
        : {
            title: 'Mi receta en Recetas Jr',
            text: 'Mira esta fotografía que tomé con Recetas Jr.',
            url: this.lastPhotoShareUrl,
            dialogTitle: 'Compartir fotografía'
          };

      await Share.share(shareOptions);
    } catch (error) {
      this.photoStatus = this.errorMessage(error, 'No se pudo compartir la fotografía.');
    }
  }

  async activateNotifications(): Promise<void> {
    try {
      this.pushToken = await this.pushNotifications.requestPermissionAndGetToken();
      this.pushStatus = 'Token FCM obtenido. Cópialo y úsalo como dispositivo de prueba en Firebase Console.';
    } catch (error) {
      this.pushStatus = this.errorMessage(
        error,
        'No se pudo obtener el token. Revisa la configuración de Firebase.'
      );
    }
  }

  async copyToken(): Promise<void> {
    if (!this.pushToken) {
      return;
    }

    try {
      await navigator.clipboard.writeText(this.pushToken);
      this.pushStatus = 'Token copiado al portapapeles.';
    } catch {
      this.pushStatus = 'No se pudo copiar automáticamente. Selecciona y copia el token manualmente.';
    }
  }

  private errorMessage(error: unknown, fallback: string): string {
    return error instanceof Error ? error.message : fallback;
  }
}
