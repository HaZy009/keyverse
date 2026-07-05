import { ArrowRight, Tag } from "lucide-react";

import Button from "../Button/Button";

import "./OrderSummary.css";

function OrderSummary({
  subtotal,
  taxes,
  total,
  savings,
  onCheckout,
  onContinueShopping,
}) {
  return (
    <aside className="order-summary">
      <h2>Order Summary</h2>

      <div className="order-summary__rows">
        <div className="order-summary__row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="order-summary__row">
          <span>Taxes (8%)</span>
          <span>${taxes.toFixed(2)}</span>
        </div>

        <div className="order-summary__row">
          <span>Delivery</span>
          <span className="order-summary__free">Free</span>
        </div>
      </div>

      <div className="order-summary__total">
        <span>Total</span>

        <strong>${total.toFixed(2)}</strong>
      </div>

      <div className="order-summary__savings">
        <Tag size={16} />

        <span>
          You save <strong>${savings.toFixed(2)}</strong> on this order
        </span>
      </div>

      <Button size="large" icon={<ArrowRight size={18} />} onClick={onCheckout}>
        Proceed to Checkout
      </Button>

      <button
        type="button"
        className="order-summary__continue"
        onClick={onContinueShopping}
      >
        ← Continue Shopping
      </button>
    </aside>
  );
}

export default OrderSummary;
