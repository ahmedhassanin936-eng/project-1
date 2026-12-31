import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

function Navbar() {
  const { cartCount } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `text-sm transition hover:text-gray-500 ${
      isActive ? "text-black font-semibold" : "text-gray-600"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <Link to="/" className="text-2xl font-bold tracking-widest">
          MODERN.
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/collection" className={navClass}>
            Collection
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        <Link to="/cart" className="relative p-2" aria-label="Shopping cart">
          <ShoppingBag size={23} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-5 px-6 py-6 border-t bg-white">
          <NavLink onClick={() => setMenuOpen(false)} to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/collection">
            Collection
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/about">
            About
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/contact">
            Contact
          </NavLink>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
