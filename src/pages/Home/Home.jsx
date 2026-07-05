import { ArrowRight, ShieldCheck, Timer, Tags, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Layout from "../../components/Layout/Layout";
import Button from "../../components/Button/Button";
import PlatformCard from "../../components/PlatformCard/PlatformCard";
import ProductCard from "../../components/ProductCard/ProductCard";

import games from "../../data/games";

import homeGamingSetup from "../../assets/images/homeGamingSetup.svg";
import platforms from "../../data/platforms";

import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const featuredGames = games.filter((game) => game.featured).slice(0, 6);

  return (
    <Layout>
      <section className="hero">
        <img src={homeGamingSetup} alt="" className="hero__background" />

        <div className="hero__overlay" />

        <div className="container hero__content">
          <span className="hero__badge">⚡ UP TO 75% OFF — LIMITED TIME</span>

          <h1>
            Instant Keys.
            <br />
            <span>Endless Adventures.</span>
          </h1>

          <p>
            Save up to 75% on your favorite games with instant digital delivery.
          </p>

          <div className="hero__buttons">
            <Button
              icon={<ArrowRight size={18} />}
              onClick={() => navigate("/deals")}
            >
              Shop Deals
            </Button>

            <Button variant="outline" onClick={() => navigate("/pc")}>
              Browse Games
            </Button>
          </div>

          <div className="hero__stats">
            <div>
              <strong>50K+</strong>
              <span>Games Sold</span>
            </div>

            <div>
              <strong>Instant</strong>
              <span>Digital Delivery</span>
            </div>

            <div>
              <strong>4.8/5</strong>
              <span>User Reviews</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">Browse by Platform</span>

          <h2 className="section-title">Choose Your Platform</h2>

          <div className="platform-grid">
            {platforms.map((platform) => (
              <PlatformCard
                key={platform.id}
                title={platform.label}
                subtitle={platform.homeSubtitle}
                image={platform.image}
                onClick={() => navigate(platform.route)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="featured-header">
            <div>
              <span className="section-label">Today's Best Deals</span>
              <h2 className="section-title">Featured Deals</h2>
            </div>

            <button
              className="featured-link"
              type="button"
              onClick={() => navigate("/deals")}
            >
              All Deals →
            </button>
          </div>

          <div className="featured-grid">
            {featuredGames.map((game) => (
              <ProductCard key={game.id} product={game} />
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Why KeyVerse</span>
            <h2 className="section-title">Fast, Safe, Affordable</h2>
          </div>

          <div className="why-grid">
            <article className="why-card">
              <Timer size={34} />
              <h3>Instant Delivery</h3>
              <p>
                Receive your digital key immediately after checkout and start
                playing without waiting.
              </p>
            </article>

            <article className="why-card">
              <ShieldCheck size={34} />
              <h3>Secure Checkout</h3>
              <p>
                A clear checkout flow designed to make users feel confident
                before purchase.
              </p>
            </article>

            <article className="why-card">
              <Tags size={34} />
              <h3>Best Prices</h3>
              <p>
                Find discounted game keys across PC and console platforms in one
                focused shopping experience.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section newsletter-section">
        <div className="container newsletter-box">
          <div>
            <span className="section-label">Stay Updated</span>

            <h2 className="section-title">Never Miss a Deal</h2>

            <p>
              Get weekly updates about new discounts, featured releases, and
              limited-time offers.
            </p>
          </div>

          <form className="newsletter-form">
            <div className="newsletter-input">
              <Mail size={18} />
              <input type="email" placeholder="Enter your email" />
            </div>

            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
