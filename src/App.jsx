import { useState, useEffect } from "react";
import "./App.css";
import Weather from "./components/weather.jsx";
import ProductList from "./components/pl.jsx";
import ProductDetail from "./components/pd.jsx";

function App() {
  const [selectedProductId, setSelectedProductId] = useState(null);

 
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert("Added to cart!");
  };

  return (
    <div className="page">
      <header className="header">
        <h1>My Store</h1>
        <p>Cart: {cart.length}</p>
      </header>

      <main className="main">
        <Weather />

        {selectedProductId ? (
          <ProductDetail
            productId={selectedProductId}
            setSelectedProductId={setSelectedProductId}
            addToCart={addToCart}
          />
        ) : (
          <ProductList setSelectedProductId={setSelectedProductId} />
        )}
      </main>

      <footer className="footer">
        <p>Nothing to see</p>
      </footer>
    </div>
  );
}

export default App;

// function Comp() {

//   const [state] = useState();


 

 
//   useEffect(() => {
//     console.log("u");
//   }, []);
//  if (state === undefined) {
//     return <p>undefined</p>;
//   }
 
//   return <p>Test</p>;
// }

// export default Comp;


// function Try() {
//   const [test, setTest] = useState();

//   useEffect(() => {
//     setTest("test");
//     console.log("test");
//   }, []);

//   return <>{console.log("render", test)}</>;
// }

// export default Try;

// function Parent() {
//   const [text] = useState("tesdfsfdt");

//   return (
//     <div>
//       <h1>Parent: {text}</h1>

//       <Child data={text} />
//     </div>
//   );
// }

// function Child({ data }) {
//   return (
//     <h2>Child: {data}</h2>
//   );
// }

// export default Parent;
