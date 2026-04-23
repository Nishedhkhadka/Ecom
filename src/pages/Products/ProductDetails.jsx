import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

function ProductDetail() {
  const navigation =  useNavigate();
  const { addToCart } = useCart();
  const { id: productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [productId]);

  if (!product) return <p className="p-10">Loading...</p>;

  return (
    <div className="p-10">
      <button
        onClick={() => navigation(-1)}
        className="mb-6 text-blue-500"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-xl shadow">
        <img
          src={product.thumbnail}
          className="w-full rounded-lg"
        />

        <div>
          <h2 className="text-3xl font-bold">{product.title}</h2>
          <p className="text-gray-600 mt-4">{product.description}</p>

          <p className="text-2xl font-bold mt-4">${product.price}</p>

          <button
            onClick={() =>  addToCart(product)}
            className="mt-6 bg-black text-white px-6 py-3 rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;