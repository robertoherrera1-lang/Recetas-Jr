import {
  createAction,
  createFeatureSelector,
  createReducer,
  createSelector,
  on,
  props
} from '@ngrx/store';

export interface FavoritesState {
  ids: string[];
}

export interface AppState {
  favorites: FavoritesState;
}

export const initialFavoritesState: FavoritesState = {
  ids: []
};

export const toggleFavorite = createAction(
  '[Favorites] Toggle recipe',
  props<{ recipeId: string }>()
);

export const favoritesReducer = createReducer(
  initialFavoritesState,
  on(toggleFavorite, (state, { recipeId }) => ({
    ...state,
    ids: state.ids.includes(recipeId)
      ? state.ids.filter((id) => id !== recipeId)
      : [...state.ids, recipeId]
  }))
);

const selectFavoritesState = createFeatureSelector<FavoritesState>('favorites');

export const selectFavoriteIds = createSelector(
  selectFavoritesState,
  (state) => state.ids
);
