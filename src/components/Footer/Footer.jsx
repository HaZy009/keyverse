import { Link } from "react-router-dom";
import "./Footer.css";
import logo from "../../assets/logo/key-verse-logo.svg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <img src={logo} alt="KeyVerse logo" />

          <p>
            Instant digital game keys at the best prices. Your adventure starts
            here.
          </p>
        </div>

        <div className="footer__column">
          <h3>Shop</h3>

          <Link to="/pc">PC</Link>
          <Link to="/playstation">PlayStation</Link>
          <Link to="/xbox">Xbox</Link>
          <Link to="/nintendo">Nintendo</Link>
          <Link to="/deals">Deals</Link>
        </div>

        <div className="footer__column">
          <h3>Support</h3>

          <span>FAQ</span>
          <span>Contact</span>
          <span>Refund Policy</span>
        </div>

        <div className="footer__column">
          <h3>Company</h3>

          <span>About</span>
          <span>Terms</span>
          <span>Privacy Policy</span>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 KeyVerse. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
