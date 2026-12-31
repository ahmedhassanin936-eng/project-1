import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold tracking-widest mb-4">MODERN.</h2>
          <p className="text-gray-400 text-sm leading-7">
            Modern Ahmed Hassanien fashion for everyday life. Discover quality,
            comfort and timeless style.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-5">QUICK LINKS</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/">Home</Link>
            <Link to="/collection">Collection</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-5">CUSTOMER SERVICE</h3>
          <p className="text-sm text-gray-400 leading-7">
            Need assistance with your order? Contact our customer support team.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} MODERN. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
