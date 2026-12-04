import { ingredientsList } from '../constants';
import type { IngredientCount } from '../types/types';
import IngredientItem from './IngredientItem';

interface Props {
    ingredients: IngredientCount[];
    onAdd: (name: string) => void;
    onRemove: (name: string) => void;
}

const IngredientList = ({ ingredients, onAdd, onRemove }: Props) => (
    <div className="controls">
        {ingredientsList.map((ingredient) => {
            const found = ingredients.find((item) => item.name === ingredient.name);
            const count = found ? found.count : 0;
            return (
                <IngredientItem
                    key={ingredient.name}
                    ingredient={ingredient}
                    count={count}
                    onAdd={() => onAdd(ingredient.name)}
                    onRemove={() => onRemove(ingredient.name)}
                />
            );
        })}
    </div>
);

export default IngredientList;