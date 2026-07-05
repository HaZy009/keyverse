import { Link, NavLink } from "react-router-dom";
import { Menu, ShoppingCart, User, X } from "lucide-react";
import { useEffect, useState } from "react";

import "./Navbar.css";
import logo from "../../assets/logo/key-verse-logo.svg";
import Button from "../Button/Button";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("keyverse-cart")) || [];
      setCartCount(cart.length);
    }

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          <img src={logo} alt="KeyVerse logo" />
        </Link>

        <nav
          className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
        >
          <NavLink to="/pc" onClick={closeMenu}>
            PC
          </NavLink>
          <NavLink to="/playstation" onClick={closeMenu}>
            PlayStation
          </NavLink>
          <NavLink to="/xbox" onClick={closeMenu}>
            Xbox
          </NavLink>
          <NavLink to="/nintendo" onClick={closeMenu}>
            Nintendo
          </NavLink>

          <NavLink to="/deals" className="navbar__deal" onClick={closeMenu}>
            Deals <span>HOT</span>
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <Link to="/cart" className="navbar__cart" aria-label="Shopping Cart">
            <ShoppingCart size={20} />

            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
          </Link>

          <Button variant="outline" size="small" icon={<User size={16} />}>
            Sign In
          </Button>

          <button
            className="navbar__menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
