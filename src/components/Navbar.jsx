import { useState } from "react";
import CartDrawer from "./CartDrawer";
import { CartContext } from "../context/cartContextInstance";
import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalItems } = useCart();
  return (
    <>
      <div className="bg-white border-b">
        <div className="bg-[#1f4d45] text-white text-center text-sm py-2">
          STOCK CLEARANCE SALE UP TO 20% OFF + FREE SHIPPING ✨
        </div>

        <div className="container flex justify-between items-center py-5">
          <Link to="/" className="text-3xl font-bold">
            NARZO
          </Link>

          <div className="hidden md:flex gap-8">
            <Link to="/">Home</Link>
            <Link to="/about-us">About Us</Link>
            <Link to="/products">Shop</Link>
            <Link to="/products?category=men">Men</Link>
            <Link to="/products?category=women">Women</Link>
          </div>

          {/* CLICKABLE CART */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="font-semibold flex items-center gap-2"
          >
            🛒 {totalItems}
          </button>
        </div>
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
export default Navbar;
