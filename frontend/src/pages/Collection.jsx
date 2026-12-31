import { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Search } from "lucide-react";

function Collection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);

    return result;
  }, [search, category, sort]);

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-14">
      <div className="text-center mb-12">
        <p className="text-xs tracking-widest text-gray-500 mb-3">EXPLORE</p>
        <h1 className="text-4xl font-semibold">Our Collection</h1>
        <p className="text-gray-500 mt-3">Discover your new favorite style.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-10">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-3 text-gray-400" size={19} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full border border-gray-300 pl-10 pr-4 py-3 outline-none focus:border-black"
          />
        </div>

        <div className="flex gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 px-3 py-3 bg-white"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 px-3 py-3 bg-white"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        {filteredProducts.length} products found
      </p>

      {filteredProducts.length ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-xl font-medium">No products found</h2>
          <p className="text-gray-500 mt-2">Try another search.</p>
        </div>
      )}
    </main>
  );
}

export default Collection;
