import { Recipe } from '../models/recipe.model';

export const RECIPES: Recipe[] = [
  {
    id: 'pozole-rojo',
    title: 'Pozole rojo',
    description: 'Un clásico mexicano, reconfortante y lleno de sabor para compartir.',
    category: 'Tradicional',
    emoji: '🍲',
    preparationMinutes: 90,
    servings: 6,
    difficulty: 'Media',
    ingredients: [
      '1 kg de maíz pozolero precocido',
      '1 kg de carne de cerdo',
      '4 chiles guajillo sin semillas',
      '2 dientes de ajo',
      '1/2 cebolla',
      'Orégano, sal y pimienta',
      'Lechuga, rábano, limón y tostadas para servir'
    ],
    steps: [
      'Cuece la carne con ajo, cebolla y sal hasta que esté suave.',
      'Hidrata los chiles, licúalos con un poco de agua y cuela la salsa.',
      'Agrega la salsa y el maíz a la olla; cocina a fuego medio hasta integrar sabores.',
      'Deshebra la carne, regrésala a la olla y rectifica la sazón.',
      'Sirve caliente con lechuga, rábano, orégano, limón y tostadas.'
    ]
  },
  {
    id: 'enchiladas-verdes',
    title: 'Enchiladas verdes',
    description: 'Tortillas bañadas en salsa de tomatillo, con crema, queso y cebolla.',
    category: 'Comida casera',
    emoji: '🌮',
    preparationMinutes: 40,
    servings: 4,
    difficulty: 'Fácil',
    ingredients: [
      '12 tortillas de maíz',
      '500 g de tomate verde',
      '2 chiles serranos',
      '1/4 de cebolla',
      '1 diente de ajo',
      '2 tazas de pollo deshebrado',
      'Crema, queso fresco y cilantro al gusto'
    ],
    steps: [
      'Hierve los tomates y chiles hasta que cambien de color.',
      'Licúa con cebolla, ajo y cilantro; cocina la salsa durante 8 minutos.',
      'Calienta las tortillas y rellénalas con pollo.',
      'Acomoda las enchiladas y báñalas con la salsa caliente.',
      'Termina con crema, queso fresco y cebolla.'
    ]
  },
  {
    id: 'tacos-papa',
    title: 'Tacos dorados de papa',
    description: 'Crujientes por fuera y suaves por dentro, ideales para una comida rápida.',
    category: 'Fácil y económico',
    emoji: '🥔',
    preparationMinutes: 35,
    servings: 4,
    difficulty: 'Fácil',
    ingredients: [
      '4 papas medianas',
      '12 tortillas de maíz',
      '1/2 taza de aceite para cocinar',
      'Lechuga finamente picada',
      'Crema y queso fresco',
      'Salsa al gusto'
    ],
    steps: [
      'Cuece las papas en agua con sal hasta que estén suaves.',
      'Pélalas y machácalas hasta obtener un puré.',
      'Rellena las tortillas con papa y dóblalas con cuidado.',
      'Dora los tacos en un sartén hasta que estén crujientes.',
      'Sirve con lechuga, crema, queso y salsa.'
    ]
  }
];
