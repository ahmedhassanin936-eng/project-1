import { Search, User, ShoppingBag, Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-5 px-4 md:px-8">
      {/* Logo */}
      <Link to="/" className="text-2xl font-semibold tracking-widest">
        FOREVER
      </Link>

      {/* Navigation */}
      <div className="hidden md:flex gap-6 text-sm">
        <Link to="/">HOME</Link>
        <Link to="/collection">COLLECTION</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT</Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button>
          <Search size={21} />
        </button>

        <Link to="/login">
          <User size={21} />
        </Link>

        <Link to="/cart">
          <ShoppingBag size={21} />
        </Link>

        <button className="md:hidden">
          <Menu size={22} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
