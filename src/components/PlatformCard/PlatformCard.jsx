import { Monitor } from "lucide-react";
import "./PlatformCard.css";

function PlatformCard({ title, subtitle, image, onClick }) {
  return (
    <article className="platform-card" onClick={onClick}>
      <img src={image} alt={title} className="platform-card__image" />

      <div className="platform-card__overlay" />

      <div className="platform-card__content">
        <h3>
          <Monitor size={16} />
          {title}
        </h3>

        <p>{subtitle}</p>
      </div>
    </article>
  );
}

export default PlatformCard;
