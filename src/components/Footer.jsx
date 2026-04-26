import { Link } from "react-router-dom";

function Footer() {
  return (
    <div>
      {/* Black section */}
      <div className="bg-black text-white text-center py-16">
        <h2 className="text-2xl font-semibold">Need help?</h2>

        <p className="text-2xl mt-2 font-bold">(+800) 1234 5678 90</p>

        <p className="text-gray-400 text-sm mt-2">
          We are available 8:00am – 7:00pm
        </p>
      </div>

      {/* Links */}
      <div className="bg-gray-100">
        <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 py-12 text-sm">
          <div>
            <h1 className="font-bold text-lg mb-3">Narzo</h1>
            <p className="text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Information</h3>
            <Link
              to="/about-us"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              About Us
            </Link>
            <Link
              to="#contact"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Contact Us
            </Link>
            <Link
              to="#returns"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Returns & Exchanges
            </Link>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Important Links</h3>
            <Link
              to="#teams"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Our Teams
            </Link>
            <Link
              to="#stores"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Stores
            </Link>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <Link
              to="#account"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              My Account
            </Link>
            <Link
              to="#tracking"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Orders Tracking
            </Link>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Categories</h3>
            <Link
              to="/products?category=men"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Men
            </Link>
            <Link
              to="/products?category=women"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Women
            </Link>
            <Link
              to="/products?category=mens-shoes"
              className="block text-gray-700 hover:text-black hover:underline cursor-pointer"
            >
              Shoes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Footer;
