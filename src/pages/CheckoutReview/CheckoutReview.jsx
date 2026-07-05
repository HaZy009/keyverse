import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, ShoppingBag, User } from "lucide-react";
import Layout from "../../components/Layout/Layout";
import Stepper from "../../components/Stepper/Stepper";
import Button from "../../components/Button/Button";
import { getCart } from "../../utils/cartStorage";
import "./CheckoutReview.css";

const checkoutSteps = [
  { title: "Cart Review", icon: ShoppingBag },
  { title: "Personal Info", icon: User },
  { title: "Payment", icon: CreditCard },
];

function CheckoutReview() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = getCart();

    if (cart.length === 0) {
      navigate("/cart");
      return;
    }

    setCartItems(cart);
  }, [navigate]);

  const subtotal = cartItems.reduce((total, item) => total + item.price, 0);
  const taxes = subtotal * 0.08;
  const total = subtotal + taxes;

  return (
    <Layout>
      <section className="checkout-page">
        <div className="container checkout-container">
          <h1>Checkout</h1>

          <Stepper steps={checkoutSteps} currentStep={1} />

          <div className="checkout-layout">
            <div className="checkout-card">
              <h2>Review Your Order</h2>

              <div className="review-items">
                {cartItems.map((item) => (
                  <article key={item.id} className="review-item">
                    <img src={item.image} alt={item.title} />

                    <div className="review-item__info">
                      <span>{item.store}</span>
                      <h3>{item.title}</h3>
                    </div>

                    <strong>${item.price.toFixed(2)}</strong>
                  </article>
                ))}
              </div>

              <Button onClick={() => navigate("/checkout/information")}>
                Continue
              </Button>
            </div>

            <aside className="checkout-summary">
              <h2>Order Summary</h2>

              {cartItems.map((item) => (
                <div key={item.id} className="checkout-summary__item">
                  <span>{item.title}</span>
                  <strong>${item.price.toFixed(2)}</strong>
                </div>
              ))}

              <div className="checkout-summary__rows">
                <div>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div>
                  <span>Taxes</span>
                  <span>${taxes.toFixed(2)}</span>
                </div>
              </div>

              <div className="checkout-summary__total">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default CheckoutReview;
