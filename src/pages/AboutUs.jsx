function AboutUs() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#1f4d45] to-[#2d6b62] text-white py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Narzo</h1>
          <p className="text-lg md:text-xl text-gray-100">
            Redefining style, quality, and affordability
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              At Narzo, our mission is to make premium fashion accessible to
              everyone. We believe that great style shouldn't come with a hefty
              price tag. We're committed to providing high-quality, trendy
              clothing and footwear that allows our customers to express
              themselves with confidence.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              We envision a future where fashion is inclusive, sustainable, and
              empowering. Our goal is to become the go-to destination for
              affordable, stylish clothing for men, women, and everyone in
              between. We aim to build a community that celebrates individuality
              and self-expression through fashion.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Why Choose Narzo?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#1f4d45] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💰
              </div>
              <h3 className="font-bold text-lg mb-2">Affordable Prices</h3>
              <p className="text-gray-600">
                Premium quality at prices that won't break the bank
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#1f4d45] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ✨
              </div>
              <h3 className="font-bold text-lg mb-2">Trendy Styles</h3>
              <p className="text-gray-600">
                Always up-to-date with the latest fashion trends
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#1f4d45] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🚚
              </div>
              <h3 className="font-bold text-lg mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Quick and reliable delivery to your doorstep
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#1f4d45] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ❤️
              </div>
              <h3 className="font-bold text-lg mb-2">Customer Care</h3>
              <p className="text-gray-600">
                Dedicated support team ready to help you
              </p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="bg-gray-50 p-12 rounded-lg">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Narzo was founded with a simple idea: fashion should be accessible
            to everyone. What started as a small passion project has grown into
            a thriving e-commerce platform serving thousands of satisfied
            customers.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            We carefully curate our collection to bring you the best mix of
            classic styles and contemporary trends. Our team works tirelessly to
            ensure that every product meets our high standards of quality while
            remaining affordable.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Today, we're proud to be a trusted destination for fashion-forward
            individuals who refuse to compromise on style or budget. We're
            constantly evolving, listening to our customers, and innovating to
            deliver the best possible experience.
          </p>
        </div>
      </div>

      {/* Contact CTA */}
    </div>
  );
}

export default AboutUs;
