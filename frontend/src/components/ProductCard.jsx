function ProductCard({ product }) {
  return (
    <div className="group cursor-pointer">
      {/* Product Image */}
      <div className="overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Product Information */}
      <div className="pt-3">
        <h3 className="text-sm text-gray-800">{product.name}</h3>

        <p className="text-sm font-medium mt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;
