import { useState } from "react";
import CartDrawer from "./CartDrawer";
import { CartContext } from "../context/cartContextInstance";
import { useCart } from "../hooks/useCart";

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
          <h1 className="text-2xl font-bold">NARZO</h1>

          <div className="hidden md:flex gap-8">
            <a href="/">Home</a>
            <a href="/products">Shop</a>
            <a href="/products?category=men">Men</a>
            <a href="/products?category=women">Women</a>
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
