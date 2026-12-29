import {
  favoritesReducer,
  initialFavoritesState,
  toggleFavorite
} from './favorites.reducer';

describe('favoritesReducer', () => {
  it('devuelve el estado inicial cuando no recibe una acción', () => {
    const state = favoritesReducer(undefined, { type: '@@init' });
    expect(state).toEqual(initialFavoritesState);
  });

  it('agrega una receta a favoritos', () => {
    const state = favoritesReducer(
      initialFavoritesState,
      toggleFavorite({ recipeId: 'pozole-rojo' })
    );

    expect(state.ids).toContain('pozole-rojo');
  });

  it('quita una receta si ya estaba marcada como favorita', () => {
    const state = favoritesReducer(
      { ids: ['pozole-rojo'] },
      toggleFavorite({ recipeId: 'pozole-rojo' })
    );

    expect(state.ids).not.toContain('pozole-rojo');
  });
});
