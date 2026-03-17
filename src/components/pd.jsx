import { useEffect, useState } from "react";

function ProductDetail({ productId, setSelectedProductId, addToCart }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!productId) return;


    const fetchProduct = async () => {
      const res = await fetch(`https://dummyjson.com/products/${productId}`);
      const data = await res.json();
      setProduct(data);
    };

    fetchProduct();
  }, [productId]);

  if (!product) return <div className="products">Loading product...</div>;

  return (
    <section className="products">
      <button onClick={() => setSelectedProductId(null)}>
        ⬅ Back
      </button>

      <h2>{product.title || "No title"}</h2>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="200"
      />

      <p>{product.description || "No description available"}</p>

      <p><strong>${product.price}</strong></p>
      <p>Brand: {product.brand || "N/A"}</p>
      <p>Category: {product.category || "N/A"}</p>

    
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </section>
  );
}

export default ProductDetail;