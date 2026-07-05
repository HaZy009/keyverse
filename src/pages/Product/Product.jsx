import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Zap } from "lucide-react";

import Layout from "../../components/Layout/Layout";
import Button from "../../components/Button/Button";
import ProductCard from "../../components/ProductCard/ProductCard";
import Toast from "../../components/Toast/Toast";

import games from "../../data/games";
import { addToCart } from "../../utils/cartStorage";

import "./Product.css";

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  const product = games.find((game) => game.id === Number(id));

  if (!product) {
    return (
      <Layout>
        <section className="product-not-found container">
          <h1>Product not found</h1>

          <Button onClick={() => navigate("/deals")}>Back to Deals</Button>
        </section>
      </Layout>
    );
  }

  const relatedGames = games
    .filter(
      (game) =>
        game.id !== product.id &&
        (game.genre === product.genre ||
          game.platforms.some((platform) =>
            product.platforms.includes(platform),
          )),
    )
    .slice(0, 4);

  function handleAddToCart() {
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
    <Layout>
      <Toast visible={toastVisible} message={toastMessage} type={toastType} />

      <section className="product-page">
        <div className="container">
          <button
            className="product-back"
            type="button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="product-details">
            <div className="product-details__image-box">
              <img src={product.image} alt={product.title} />

              <span className="product-details__discount">
                -{product.discount}%
              </span>
            </div>

            <div className="product-details__info">
              <span className="product-details__store">{product.store}</span>

              <h1>{product.title}</h1>

              <div className="product-details__rating">
                <Star size={18} fill="currentColor" />
                <span>{product.rating}/5</span>
              </div>

              <p className="product-details__description">
                {product.description}
              </p>

              <div className="product-details__meta">
                <div>
                  <span>Genre</span>
                  <strong>{product.genre}</strong>
                </div>

                <div>
                  <span>Release Year</span>
                  <strong>{product.releaseYear}</strong>
                </div>

                <div>
                  <span>Availability</span>
                  <strong>
                    {product.availability === "preorder"
                      ? "Pre-order"
                      : "Available Now"}
                  </strong>
                </div>
              </div>

              <div className="product-details__platforms">
                {product.platforms.map((platform) => (
                  <span key={platform}>{platform}</span>
                ))}
              </div>

              <div className="product-details__purchase">
                <div>
                  <span className="product-details__price">
                    ${product.price}
                  </span>

                  <span className="product-details__old-price">
                    ${product.oldPrice}
                  </span>
                </div>

                <Button
                  size="large"
                  icon={<ShoppingCart size={20} />}
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
              </div>

              <div className="product-details__trust">
                <p>
                  <Zap size={18} />
                  Instant digital delivery
                </p>

                <p>
                  <ShieldCheck size={18} />
                  Secure checkout prototype
                </p>
              </div>
            </div>
          </div>

          <section className="related-products">
            <h2>Similar Games</h2>

            <div className="related-products__grid">
              {relatedGames.map((game) => (
                <ProductCard key={game.id} product={game} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </Layout>
  );
}

export default Product;
