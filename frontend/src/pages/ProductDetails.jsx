import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { productId } = useParams();

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-medium">Product not found</h1>
      </div>
    );
  }

  return (
    <section className="py-12 px-4 md:px-8">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-gray-100">
          <img src={product.image} alt={product.name} className="w-full" />
        </div>

        {/* Information */}
        <div className="py-5">
          <p className="text-gray-500 text-sm mb-2">{product.category}</p>

          <h1 className="text-3xl font-medium mb-4">{product.name}</h1>

          <p className="text-xl font-medium mb-6">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-600 leading-7 mb-8">{product.description}</p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
