interface Props {
    price: number;
}

const Price = ({ price }: Props) => <div className="price">Цена: {price} сом</div>;

export default Price;