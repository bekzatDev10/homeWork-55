import meatImage from './assets/meat.PNG';
import cheeseImage from './assets/cheese.PNG';
import saladImage from './assets/salad.PNG';
import tomatoImage from './assets/tomato.PNG';
import type { Ingredient } from './types/types';

export const INGREDIENTS: Ingredient[] = [
    { name: 'Meat', price: 80, image: meatImage },
    { name: 'Cheese', price: 50, image: cheeseImage },
    { name: 'Salad', price: 10, image: saladImage },
    { name: 'Tomato', price: 20, image: tomatoImage },
];