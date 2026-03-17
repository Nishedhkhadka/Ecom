import { useEffect, useState } from "react";

function ProductList({ setSelectedProductId }) {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        console.log("Product fetch error:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="products">Loading products...</div>;

  return (
    <section className="products">
      <h2>Product Listing</h2>

      <div className="cardContainer">
        {products.slice(0, 8).map((product) => (
          <div
            key={product.id}
            className="card"
            onClick={() => setSelectedProductId(product.id)}
          >
            <h3>{product.title}</h3>
            <p>{product.description.slice(0, 60)}...</p>
            <p><strong>${product.price}</strong></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;