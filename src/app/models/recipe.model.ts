export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: string;
  emoji: string;
  preparationMinutes: number;
  servings: number;
  difficulty: 'Fácil' | 'Media' | 'Avanzada';
  ingredients: string[];
  steps: string[];
}
