import React from "react";
import Hero from "../../components/Hero";
import Features from "../../components/Features";
import Categories from "../../components/Categories";
import ProductDetail from "../../components/ProductDetail";
import ProductList from "../../components/ProductList";
import CartDrawer from "../../components/CartDrawer";

const Home = () => {
  // const [selectedProductId, setSelectedProductId] = useState(null);
  // const [isCartOpen, setIsCartOpen] = useState(false);

  // const [cart, setCart] = useState(() => {
  //   const savedCart = localStorage.getItem("cart");
  //   return savedCart ? JSON.parse(savedCart) : [];
  // });

  // useEffect(() => {
  //   localStorage.setItem("cart", JSON.stringify(cart));
  // }, [cart]);

  // const addToCart = (product) => {
  //   setCart((prev) => [...prev, product]);
  //   setIsCartOpen(true); // auto open cart
  // };

  // const removeFromCart = (id) => {
  //   setCart((prev) => prev.filter((item, i) => i !== id));
  // };
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* <Navbar
      cartCount={cart.length}
      openCart={() => setIsCartOpen(true)}
    /> */}

      <main className="flex-grow">
        <>
          <Hero />
          <Features />
          <Categories />
        </>

        {/* {selectedProductId ? (
          <ProductDetail
            productId={selectedProductId}
            setSelectedProductId={setSelectedProductId}
            addToCart={addToCart}
          />
        ) : (
        )} */}
        <ProductList centerTitle={true} />
      </main>

      {/* <Footer /> */}

      {/* CART DRAWER */}
    </div>
  );
};

export default Home;
