import { Trash2 } from "lucide-react";
import "./CartItem.css";

function CartItem({ item, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item__image" />

      <div className="cart-item__info">
        <div className="cart-item__top">
          <span className="cart-item__store">{item.store}</span>

          <span className="cart-item__discount">-{item.discount}%</span>
        </div>

        <h3>{item.title}</h3>

        <div className="cart-item__platforms">
          {item.platforms.map((platform) => (
            <span key={platform}>{platform}</span>
          ))}
        </div>
      </div>

      <div className="cart-item__price">
        <strong>${item.price}</strong>
        <span>${item.oldPrice}</span>
      </div>

      <button
        className="cart-item__remove"
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.title} from cart`}
      >
        <Trash2 size={18} />
      </button>
    </article>
  );
}

export default CartItem;
