import type { Ingredient } from '../types/types';

interface Props {
    ingredient: Ingredient;
    count: number;
    onAdd: () => void;
    onRemove: () => void;
}

const IngredientItem = ({ ingredient, count, onAdd, onRemove }: Props) => (
    <div className="IngredientItem">
        <button onClick={onAdd}>
            <img src={ingredient.image} alt={ingredient.name} width={40} />
            {ingredient.name}
        </button>
        <span>x{count}</span>
        <button onClick={onRemove} disabled={count === 0}>Удалить</button>
    </div>
);

export default IngredientItem;
