import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";

function Hero() {
  const slides = [
    {
      title: "SALE OF 70%",
      subtitle: "Spring – Summer 2024",
      desc: "Fashion is a form of self-expression and autonomy",
      img: "/images/hero1.png",
    },
    {
      title: "NEW ARRIVALS",
      subtitle: "Fresh Collection",
      desc: "Discover the latest fashion trends now",
      img: "/images/hero2.png",
    },
  ];

  return (
    <div className="bg-gray-100">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        className="container py-12"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
              {/* LEFT */}
              <div className="w-full md:max-w-xl text-center md:text-left">
                <p className="italic text-gray-500 text-sm md:text-base">
                  {slide.subtitle}
                </p>

                <h1 className="text-4xl md:text-6xl font-bold my-6 leading-tight">
                  {slide.title}
                </h1>

                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  {slide.desc}
                </p>

                <Link to="/products">
                  <button className="bg-red-500 text-white px-6 py-3 rounded w-full sm:w-auto">
                    Shop Collections
                  </button>
                </Link>
              </div>

              {/* RIGHT IMAGE */}
              <img
                src={slide.img}
                className="w-full max-w-xl mx-auto md:mx-0"
                alt="hero"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Hero;
