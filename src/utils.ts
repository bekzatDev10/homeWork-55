import { basePrice, ingredientsList } from './constants';
import type { IngredientCount } from './types/types';

export const getTotalPrice = (ingredients: IngredientCount[]): number =>
    ingredients.reduce((total, item) => {
        const info = ingredientsList.find((ing) => ing.name === item.name);
        return info ? total + info.price * item.count : total;
    }, basePrice)