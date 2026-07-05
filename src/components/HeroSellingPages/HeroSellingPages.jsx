import "./HeroSellingPages.css";

function HeroSellingPages({ label, title, description, image }) {
  return (
    <section className="selling-hero">
      <img src={image} alt="" className="selling-hero__image" />

      <div className="selling-hero__overlay" />

      <div className="container selling-hero__content">
        {label && <span>{label}</span>}

        <h1>{title}</h1>

        <p>{description}</p>
      </div>
    </section>
  );
}

export default HeroSellingPages;