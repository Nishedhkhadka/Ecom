import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const categoriesData = [
      { slug: "men", name: "Men" },
      { slug: "women", name: "Women" },
      { slug: "fragrances", name: "Fragrances" },
    ];

    // Fetch a sample product from each category to get an image
    Promise.all(
      categoriesData.map((cat) => {
        const apiCategory =
          cat.slug === "men"
            ? "mens-shirts"
            : cat.slug === "women"
              ? "womens-dresses"
              : cat.slug;
        return fetch(
          `https://dummyjson.com/products/category/${apiCategory}?limit=1`,
        )
          .then((res) => res.json())
          .then((productData) => ({
            ...cat,
            image:
              productData.products[0]?.thumbnail ||
              "https://placehold.net/400x300.png",
          }));
      }),
    ).then(setCategories);
  }, []);

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.slug}
            onClick={() => navigate(`/products?category=${cat.slug}`)}
            className="relative overflow-hidden rounded-3xl group cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-64 sm:h-72 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {cat.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
