import product1 from "../assets/products/product-01.jpg";
import product2 from "../assets/products/product-02.jpg";
import product3 from "../assets/products/product-03.jpg";
import product4 from "../assets/products/product-04.jpg";

const products = [
  {
    id: 1,
    name: "Classic Cotton Shirt",
    price: 45,
    image: product1,
    category: "Men",
    description:
      "A classic cotton shirt designed for comfortable everyday wear.",
  },

  {
    id: 2,
    name: "Premium Casual Shirt",
    price: 55,
    image: product2,
    category: "Men",
    description: "A premium casual shirt with a clean modern design.",
  },

  {
    id: 3,
    name: "Modern Oversized Shirt",
    price: 60,
    image: product3,
    category: "Women",
    description: "A modern oversized shirt made for a relaxed everyday style.",
  },

  {
    id: 4,
    name: "Classic Denim Jacket",
    price: 85,
    image: product4,
    category: "Men",
    description: "A timeless denim jacket suitable for casual outfits.",
  },
];

export default products;
