import type { ReactNode } from 'react';
import type { IngredientCount } from '../types/types';

interface Props {
    ingredients: IngredientCount[];
}

const Burger = ({ ingredients }: Props) => {
    const layers: ReactNode[] = [];

    ingredients.forEach((item) => {
        for (let i = 0; i < item.count; i++) {
            layers.push(<div key={`${item.name}-${i}`} className={item.name}></div>);
        }
    });

    return (
        <div className="burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>
            {layers}
            <div className="BreadBottom"></div>
        </div>
    );
};

export default Burger;