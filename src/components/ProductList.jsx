import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const url = category
      ? `https://dummyjson.com/products/category/${category}`
      : "https://dummyjson.com/products";

    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, [category]);

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Trending Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.slice(0, 12).map((product) => (
          <a
            href={`/products/${product.id}`}
            key={product.id}
            className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer p-4"
          >
            <img
              src={product.thumbnail || "https://placehold.net/600x600.png"}
              className="h-40 w-full object-cover rounded"
            />

            <h3 className="mt-3 font-semibold">{product.title}</h3>
            <p className="text-gray-500 text-sm">
              {product.description.slice(0, 50)}...
            </p>

            <p className="font-bold mt-2">${product.price}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
