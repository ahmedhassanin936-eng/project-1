import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard.jsx";

function Collection() {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <section className="py-12 px-4 md:px-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-medium">Collection</h1>

        <p className="text-gray-500 mt-2">
          Explore our latest fashion collection.
        </p>
      </div>

      {/* Categories */}
      <div className="flex gap-3 mb-10 flex-wrap">
        {["All", "Men", "Women"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-2 border text-sm transition ${
              category === item
                ? "bg-black text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Collection;
