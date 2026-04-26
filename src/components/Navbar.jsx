import { useState } from "react";
import CartDrawer from "./CartDrawer";
import { CartContext } from "../context/cartContextInstance";
import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  return (
    <>
      <div className="bg-white border-b">
        <div className="bg-[#1f4d45] text-white text-center text-sm py-2">
          STOCK CLEARANCE SALE UP TO 20% OFF + FREE SHIPPING ✨
        </div>

        <div className="container flex flex-wrap items-center justify-between gap-4 py-5">
          <Link to="/" className="text-3xl font-bold">
            NARZO
          </Link>

          <div className="hidden md:flex flex-1 justify-center gap-8 text-sm font-medium">
            <Link to="/">Home</Link>
            <Link to="/products">Shop</Link>
            <Link to="/products?category=men">Men</Link>
            <Link to="/products?category=women">Women</Link>
            <Link to="/about-us">About Us</Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg border border-gray-200 text-gray-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="font-semibold flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2"
            >
              🛒 {totalItems}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="container flex flex-col gap-3 py-4 text-sm">
              <Link to="/" className="block py-2 border-b border-gray-100">
                Home
              </Link>
              <Link
                to="/products"
                className="block py-2 border-b border-gray-100"
              >
                Shop
              </Link>
              <Link
                to="/products?category=men"
                className="block py-2 border-b border-gray-100"
              >
                Men
              </Link>
              <Link
                to="/products?category=women"
                className="block py-2 border-b border-gray-100"
              >
                Women
              </Link>
              <Link to="/about-us" className="block py-2">
                About Us
              </Link>
            </div>
          </div>
        )}
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
export default Navbar;
