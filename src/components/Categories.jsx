function Categories() {
    const data = [
      { title: "Women", img: "/images/cat1.jpg" },
      { title: "Shoes Collection", img: "/images/shoes.jpg" },
      { title: "Hoodies", img: "/images/cat3.jpg" },
    ];
  
    return (
      <div className="container py-16 grid md:grid-cols-3 gap-8">
        {data.map((item, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-xl group cursor-pointer"
          >
            <img
              src={item.img}
              className="w-full h-[350px] object-cover group-hover:scale-105 transition duration-300"
            />
  
            {/* Label */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-2 font-semibold shadow-md">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    );
  }
  export default Categories;