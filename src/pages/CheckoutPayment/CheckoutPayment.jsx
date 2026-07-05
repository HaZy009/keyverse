import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, CreditCard, Lock, ShoppingBag, User } from "lucide-react";
import Layout from "../../components/Layout/Layout";
import Stepper from "../../components/Stepper/Stepper";
import Button from "../../components/Button/Button";
import { getCart } from "../../utils/cartStorage";
import "./CheckoutPayment.css";
import { clearCart } from "../../utils/cartStorage";

const checkoutSteps = [
  { title: "Cart Review", icon: ShoppingBag },
  { title: "Personal Info", icon: User },
  { title: "Payment", icon: CreditCard },
];

function CheckoutPayment() {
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

  function handleSubmit(event) {
    event.preventDefault();

    clearCart();

    navigate("/confirmation");
  }

  return (
    <Layout>
      <section className="checkout-page">
        <div className="container checkout-container">
          <h1>Checkout</h1>

          <Stepper steps={checkoutSteps} currentStep={3} />

          <div className="checkout-layout">
            <form className="checkout-card" onSubmit={handleSubmit}>
              <h2>Payment Details</h2>

              <div className="payment-warning">
                <AlertCircle size={16} />
                <span>
                  This is a demonstration prototype. No real payment will be
                  processed.
                </span>
              </div>

              <div className="checkout-form">
                <label>
                  Cardholder Name
                  <input type="text" placeholder="John Doe" required />
                </label>

                <label>
                  Card Number
                  <div className="card-input">
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      required
                    />
                    <CreditCard size={18} />
                  </div>
                </label>

                <div className="payment-row">
                  <label>
                    Expiration Date
                    <input type="text" placeholder="MM / YY" required />
                  </label>

                  <label>
                    CVV
                    <input type="password" placeholder="•••" required />
                  </label>
                </div>
              </div>

              <div className="payment-security">
                <Lock size={14} />
                Your payment information is encrypted and secure.
              </div>

              <div className="checkout-actions">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => navigate("/checkout/information")}
                >
                  ← Back
                </Button>

                <Button type="submit">Complete Purchase</Button>
              </div>
            </form>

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

export default CheckoutPayment;
