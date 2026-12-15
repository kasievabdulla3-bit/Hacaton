import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/site/productlist')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Ошибка загрузки карточек');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h1 style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</h1>;
  }

  return (
    <div className="product_list">
      <h1>Каталог туризма</h1>
      <div className="product_cards">
        {products.map((elem) => (
          <ProductCard 
            key={elem._id || elem.id} 
            elem={elem} 
            addToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
}
