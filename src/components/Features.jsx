function Features() {
    const items = [
      { icon: "🚚", title: "Free Delivery", sub: "For all purchase" },
      { icon: "⏰", title: "Support 24/7", sub: "Give Feedback" },
      { icon: "💸", title: "Discount Offer", sub: "Ultimate Savings" },
      { icon: "🔒", title: "Secure Payment", sub: "100% Security Guarantee" },
    ];
  
    return (
      <div className="bg-white border-t border-b">
        <div className="container grid grid-cols-2 md:grid-cols-4 py-10 gap-6">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="text-2xl">{item.icon}</div>
  
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  export default Features;