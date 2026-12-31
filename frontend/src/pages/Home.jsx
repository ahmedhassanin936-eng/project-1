import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <main>
      <section className="relative min-h-[550px] md:min-h-[650px] flex items-center bg-gray-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800"
          alt="Fashion collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-8 text-white">
          <p className="text-sm tracking-[4px] mb-5">NEW COLLECTION 2026</p>
          <h1 className="text-5xl md:text-7xl font-semibold max-w-2xl leading-tight">
            Dress With Confidence.
          </h1>
          <p className="mt-6 text-gray-200 max-w-lg leading-7">
            Discover modern fashion designed for your lifestyle.
          </p>
          <Link
            to="/collection"
            className="inline-block bg-white text-black px-9 py-4 mt-9 text-sm font-semibold hover:bg-gray-200 transition"
          >
            SHOP COLLECTION
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-xs tracking-widest text-gray-500 mb-2">
              OUR SELECTION
            </p>
            <h2 className="text-3xl font-semibold">Featured Products</h2>
          </div>
          <Link
            to="/collection"
            className="text-sm underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-gray-100 py-20 px-6 text-center">
        <p className="text-xs tracking-widest text-gray-500 mb-3">
          OUR PHILOSOPHY
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold">
          Simple. Modern. Timeless.
        </h2>
        <p className="max-w-xl mx-auto text-gray-600 mt-5 leading-7">
          We believe great style starts with quality and simplicity. Find pieces
          that make you feel confident every day.
        </p>
        <Link
          to="/about"
          className="inline-block mt-7 border-b border-black pb-1 text-sm"
        >
          Discover Our Story
        </Link>
      </section>
    </main>
  );
}

export default Home;
