import products from "../data/products";
import ProductCard from "./ProductCard.jsx";

function LatestCollection() {
  return (
    <section className="py-16 px-4 md:px-8">
      {/* Section Header */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-8 h-[1px] bg-gray-400"></span>

          <h2 className="text-2xl md:text-3xl font-medium tracking-wide">
            LATEST COLLECTION
          </h2>

          <span className="w-8 h-[1px] bg-gray-400"></span>
        </div>

        <p className="text-gray-500 text-sm max-w-xl mx-auto">
          Discover our latest fashion collection, carefully selected for modern
          everyday style.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default LatestCollection;
