import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        // Fetch a sample product from each category to get an image
        Promise.all(
          data.slice(0, 6).map((cat) =>
            fetch(`https://dummyjson.com/products/category/${cat.slug}?limit=1`)
              .then((res) => res.json())
              .then((productData) => ({
                ...cat,
                image:
                  productData.products[0]?.thumbnail ||
                  "https://placehold.net/400x300.png",
              })),
          ),
        ).then(setCategories);
      });
  }, []);

  return (
    <div className="container py-16 grid md:grid-cols-2 lg:grid-cols-2 gap-8">
      {categories.map((cat) => (
        <div
          key={cat.slug}
          onClick={() => navigate(`/products?category=${cat.slug}`)}
          className="relative overflow-hidden rounded-2xl group cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all"
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
            <h2 className="text-2xl font-bold text-white">{cat.name}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Categories;
