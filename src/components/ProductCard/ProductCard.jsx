import { useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../Button/Button";
import Toast from "../Toast/Toast";

import { addToCart } from "../../utils/cartStorage";

import "./ProductCard.css";

function ProductCard({ product, badge }) {
  const navigate = useNavigate();

  const badgeText = badge || product.store;

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  function openProduct() {
    navigate(`/product/${product.id}`);
  }

  function handleAddToCart(event) {
    event.stopPropagation();

    const added = addToCart(product);

    if (added) {
      setToastMessage(`${product.title} added to cart.`);
      setToastType("success");
    } else {
      setToastMessage(`${product.title} is already in your cart.`);
      setToastType("error");
    }

    setToastVisible(true);

    setTimeout(() => {
      setToastVisible(false);
    }, 2000);
  }

  return (
    <>
      <Toast visible={toastVisible} message={toastMessage} type={toastType} />

      <article className="product-card" onClick={openProduct}>
        <div className="product-card__image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="product-card__image"
          />

          <span className="product-card__discount">-{product.discount}%</span>

          <span className="product-card__rating">
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <div className="product-card__body">
          <span className="product-card__store">{badgeText}</span>

          <h3 className="product-card__title">{product.title}</h3>

          <div className="product-card__price-row">
            <span className="product-card__price">${product.price}</span>

            <span className="product-card__old-price">${product.oldPrice}</span>
          </div>

          <Button
            variant="outline"
            size="small"
            icon={<ShoppingCart size={16} />}
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </article>
    </>
  );
}

export default ProductCard;
