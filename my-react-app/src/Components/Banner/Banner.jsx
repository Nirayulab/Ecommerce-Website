import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight, ChevronLeft, ChevronRight } from "lucide-react";


const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 right-[-50px] z-10 transform -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-200 transition"
      onClick={onClick}
      aria-label="Next"
      type="button"
    >
      <ChevronRight className="w-6 h-6 text-gray-700" />
    </button>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 left-[-30px] z-10 transform -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-200 transition"
      onClick={onClick}
      aria-label="Previous"
      type="button"
    >
      <ChevronLeft className="w-6 h-6 text-gray-700" />
    </button>
  );
};

const Banner = () => {
  const products = [
    {
      id: 1,
      title: "Summer Collection 2024",
      subTitle: "Discover the latest trends for the season",
      image: "/assets/Banner/banner_image.png",
    },
    {
      id: 2,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/assets/Banner/banner_image.png",
    },
    {
      id: 3,
      title: "New Arrivals",
      subTitle: "Be the first to shop our newest products",
      image: "/assets/Banner/banner_image.png",
    },
    {
      id: 4,
      title: "Special Offers",
      subTitle: "Limited time deals on selected items",
      image: "/assets/Banner/banner_image.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    pauseOnFocus: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="container mx-auto md:px-4">
      <div className="slider-container w-full h-full">
        <Slider {...settings}>
          {products.map((product) => (
            <div
              key={product.id}
              className="banner_slide_item flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0"
            >
              {/* Text Content */}
              <div className="banner_text w-full lg:w-1/2 px-2 sm:px-6">
                <h3 className="text-2xl sm:text-4xl lg:text-6xl text-[#272343] font-bold mb-4 leading-tight font-inter">
                  {product.title}
                </h3>
                <p className="text-sm sm:text-base text-[#272343] uppercase mb-4 font-inter">
                  {product.subTitle}
                </p>
                <button className="w-fit flex items-center gap-2 px-5 py-3 bg-[#029fae] text-white rounded-lg capitalize">
                  Shop Now <MoveRight />
                </button>
              </div>

              {/* Image Content */}
              <div className="banner_image w-full lg:w-1/2 flex justify-center lg:justify-end px-2 sm:px-6">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-40 sm:w-64 md:w-80 lg:w-[500px] xl:w-[600px] h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Banner;
