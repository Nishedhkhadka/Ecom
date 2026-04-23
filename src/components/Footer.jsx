function Footer() {
    return (
      <div>
  
        {/* Black section */}
        <div className="bg-black text-white text-center py-16">
          <h2 className="text-2xl font-semibold">Need help?</h2>
  
          <p className="text-2xl mt-2 font-bold">
            (+800) 1234 5678 90
          </p>
  
          <p className="text-gray-400 text-sm mt-2">
            We are available 8:00am – 7:00pm
          </p>
        </div>
  
        {/* Links */}
        <div className="bg-gray-100">
          <div className="container grid md:grid-cols-5 gap-8 py-12 text-sm">
  
            <div>
              <h1 className="font-bold text-lg mb-3">Narzo</h1>
              <p className="text-gray-500">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
  
            <div>
              <h3 className="font-semibold mb-3">Information</h3>
              <p>About Us</p>
              <p>Contact Us</p>
              <p>Returns & Exchanges</p>
            </div>
  
            <div>
              <h3 className="font-semibold mb-3">Important Links</h3>
              <p>Our Teams</p>
              <p>Stores</p>
            </div>
  
            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <p>My Account</p>
              <p>Orders Tracking</p>
            </div>
  
            <div>
              <h3 className="font-semibold mb-3">Categories</h3>
              <p>Men</p>
              <p>Women</p>
              <p>Shoes</p>
            </div>
  
          </div>
        </div>
      </div>
    );
  }
  export default Footer;