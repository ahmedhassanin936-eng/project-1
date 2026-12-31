import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShoppingBag, Check } from "lucide-react";
import products from "../data/products";
import { useShop } from "../context/ShopContext";

function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useShop();

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-semibold">Product Not Found</h1>
        <Link to="/collection" className="underline mt-5 inline-block">
          Back to Collection
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;

    addToCart(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-gray-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[3/4] object-cover"
          />
        </div>

        <div className="py-4 md:py-10">
          <p className="text-sm text-gray-500 mb-3">{product.category}</p>

          <h1 className="text-3xl md:text-4xl font-semibold mb-5">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold mb-7">
            ${product.price.toFixed(2)}
          </p>

          <div className="border-t pt-6">
            <h2 className="text-sm font-semibold mb-3">DESCRIPTION</h2>
            <p className="text-gray-600 leading-7">{product.description}</p>
          </div>

          <div className="border-t mt-7 pt-6">
            <h2 className="text-sm font-semibold mb-4">SELECT SIZE</h2>

            <div className="flex gap-3 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border transition ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {!selectedSize && (
              <p className="text-xs text-gray-500 mt-3">
                Please select your size.
              </p>
            )}
          </div>

          <div className="border-t mt-7 pt-6">
            <h2 className="text-sm font-semibold mb-4">QUANTITY</h2>

            <div className="flex items-center border w-fit">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-3"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-3"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className="w-full mt-8 bg-black text-white py-4 flex justify-center items-center gap-3 hover:bg-gray-800 disabled:bg-gray-300 transition"
          >
            {added ? <Check size={20} /> : <ShoppingBag size={20} />}
            {added ? "ADDED TO CART" : "ADD TO CART"}
          </button>

          <p className="text-sm text-gray-500 mt-5">
            Free shipping on orders over $100.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
