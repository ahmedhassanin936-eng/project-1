import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useShop();

  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={45} className="mx-auto text-gray-400" />
        <h1 className="text-3xl font-semibold mt-6">Your Cart is Empty</h1>
        <p className="text-gray-500 mt-3">Discover something you love.</p>
        <Link
          to="/collection"
          className="inline-block bg-black text-white px-8 py-4 mt-8"
        >
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-14">
      <h1 className="text-3xl font-semibold mb-10">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="flex gap-5 border-b pb-6"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-36 object-cover bg-gray-100"
              />

              <div className="flex-1">
                <Link
                  to={`/product/${item.id}`}
                  className="font-medium hover:underline"
                >
                  {item.name}
                </Link>

                <p className="text-sm text-gray-500 mt-2">Size: {item.size}</p>

                <p className="font-semibold mt-2">${item.price.toFixed(2)}</p>

                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, item.quantity - 1)
                    }
                    className="border px-3 py-1"
                    disabled={item.quantity === 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, item.quantity + 1)
                    }
                    className="border px-3 py-1"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="ml-auto text-gray-500 hover:text-red-600"
                    aria-label="Remove product"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-6 h-fit">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-4 text-sm">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-5 text-sm">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="border-t pt-5 flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <button
            disabled
            className="w-full bg-black text-white py-4 mt-7 opacity-50 cursor-not-allowed"
          >
            CHECKOUT COMING SOON
          </button>

          <Link
            to="/collection"
            className="block text-center text-sm underline mt-5"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Cart;
