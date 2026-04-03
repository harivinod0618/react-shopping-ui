
import React from "react";


const Collection = (props) => {
  const {
    title,
    image1, image2, image3, image4, image5,
    price1, price2, price3, price4, price5
  } = props.gentsFashion;

  const products = [
    { img: image1, price: price1 },
    { img: image2, price: price2 },
    { img: image3, price: price3 },
    { img: image4, price: price4 },
    { img: image5, price: price5 },
  ];

  return (
    <div className="collection-section">
      <h2 className="collection-title">{title}</h2>

      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={title} />
            <div className="product-info">
              <p className="product-name">Stylish Outfit</p>
              <p className="product-price">₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collection;