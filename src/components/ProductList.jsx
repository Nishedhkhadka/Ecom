import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const menCategories = ["mens-shirts", "mens-shoes", "mens-watches"];
const womenCategories = [
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];

function ProductList({ showTitle = true, centerTitle = false }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let allProducts = [];

        if (category === "men") {
          // Fetch from all mens categories
          const promises = menCategories.map((cat) =>
            fetch(`https://dummyjson.com/products/category/${cat}`).then(
              (res) => res.json(),
            ),
          );
          const results = await Promise.all(promises);
          allProducts = results.flatMap((data) => data.products);
        } else if (category === "women") {
          // Fetch from all womens categories
          const promises = womenCategories.map((cat) =>
            fetch(`https://dummyjson.com/products/category/${cat}`).then(
              (res) => res.json(),
            ),
          );
          const results = await Promise.all(promises);
          allProducts = results.flatMap((data) => data.products);
        } else if (category) {
          // Fetch single category
          const res = await fetch(
            `https://dummyjson.com/products/category/${category}`,
          );
          const data = await res.json();
          allProducts = data.products;
        } else {
          // Fetch all products
          const res = await fetch("https://dummyjson.com/products");
          const data = await res.json();
          allProducts = data.products;
        }

        setProducts(allProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [category]);

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-10">
      {showTitle && (
        <h2
          className={`text-3xl font-bold mb-6 ${centerTitle ? "text-center" : "text-left"}`}
        >
          Trending Products
        </h2>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.slice(0, 12).map((product) => (
          <a
            href={`/products/${product.id}`}
            key={product.id}
            className="bg-white rounded-3xl shadow-sm hover:shadow-lg transition p-4 block"
          >
            <img
              src={product.thumbnail || "https://placehold.net/600x600.png"}
              className="h-56 w-full object-cover rounded-2xl"
            />

            <h3 className="mt-4 font-semibold text-lg line-clamp-2">
              {product.title}
            </h3>
            <p className="text-gray-500 text-sm mt-2 line-clamp-3">
              {product.description.slice(0, 50)}...
            </p>

            <p className="font-bold mt-4">${product.price}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
