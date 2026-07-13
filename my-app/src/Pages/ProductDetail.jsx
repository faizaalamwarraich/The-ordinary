import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Styles/ProductDetail.css"; // Create a separate CSS file for styling

const ProductDetail = () => {
  const { category, productName } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => {
        if (data[category]) {
          // Normalize and compare names to avoid case issues
          const foundProduct = data[category].find(
            (p) => p.name.toLowerCase() === productName.toLowerCase()
          );
          setProduct(foundProduct);
        }
      });
  }, [category, productName]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="product-detail">
      <img
        src={product.image_url.startsWith("/") ? product.image_url : `/${product.image_url}`}
        alt={product.name}
        className="product-image"
        onError={(e) => (e.target.src = "/Product Not Found.png")}
      />
      <div className="product-details">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>Price: ${product.price}</h3>

        <h4>Targets:</h4>
        <ul className="product-list">
          {product.targets?.map((target, index) => (
            <li key={index}>{target}</li>
          ))}
        </ul>

        <h4>Key Ingredients:</h4>
        <ul className="product-list">
          {product.key_ingredients?.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>

        <button className="buy-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetail;
