import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="pt-3">
        <p className="text-xs text-gray-500 mb-1">{product.category}</p>
        <h3 className="text-sm text-gray-800">{product.name}</h3>
        <p className="text-sm font-semibold mt-2">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;
