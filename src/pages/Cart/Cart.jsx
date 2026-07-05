import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import Layout from "../../components/Layout/Layout";
import Button from "../../components/Button/Button";
import CartItem from "../../components/CartItem/CartItem";
import OrderSummary from "../../components/OrderSummary/OrderSummary";

import { getCart, removeFromCart } from "../../utils/cartStorage";

import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  function handleRemove(productId) {
    const updatedCart = removeFromCart(productId);
    setCartItems(updatedCart);
  }

  const subtotal = cartItems.reduce((total, item) => total + item.price, 0);

  const oldSubtotal = cartItems.reduce(
    (total, item) => total + item.oldPrice,
    0,
  );

  const taxes = subtotal * 0.08;
  const total = subtotal + taxes;
  const savings = oldSubtotal - subtotal;

  if (cartItems.length === 0) {
    return (
      <Layout>
        <section className="cart-page">
          <div className="container cart-empty">
            <ShoppingCart size={52} />

            <h1>Your cart is empty</h1>

            <p>
              Browse our latest deals and add your favorite digital games to
              your cart.
            </p>

            <Button onClick={() => navigate("/deals")}>Browse Deals</Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="cart-page">
        <div className="container">
          <div className="cart-header">
            <span className="section-label">Shopping Cart</span>

            <h1>Your Cart</h1>

            <p>{cartItems.length} item(s) ready for checkout</p>
          </div>

          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} onRemove={handleRemove} />
              ))}
            </div>

            <OrderSummary
              subtotal={subtotal}
              taxes={taxes}
              total={total}
              savings={savings}
              onCheckout={() => navigate("/checkout/review")}
              onContinueShopping={() => navigate("/deals")}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Cart;
