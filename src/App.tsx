import { useState } from 'react';
import './App.css';
import { ingredientsList } from './constants';
import { getTotalPrice } from './utils';
import type { IngredientCount } from './types/types';
import IngredientList from './components/IngredientList';
import Burger from './components/Burger';
import Price from './components/Price';

const App = () => {
    const [ingredientCounts, setIngredientCounts] = useState<IngredientCount[]>(
        ingredientsList.map((item) => ({ name: item.name, count: 0 }))
    );

    const handleAdd = (name: string) => {
        setIngredientCounts((prevState) =>
            prevState.map((item) =>
                item.name === name ? { ...item, count: item.count + 1 } : item
            )
        );
    };


    const handleRemove = (name: string) => {
        setIngredientCounts((prevState) =>
            prevState.map((item) =>
                item.name === name && item.count > 0
                    ? { ...item, count: item.count - 1 } : item
            )
        );
    };

    return (
        <div className="App">
            <IngredientList
                ingredients={ingredientCounts}
                onAdd={handleAdd}
                onRemove={handleRemove}
            />
            <div className="preview">
                <Burger ingredients={ingredientCounts} />
                <Price price={getTotalPrice(ingredientCounts)} />
            </div>
        </div>
    );
};

export default App;