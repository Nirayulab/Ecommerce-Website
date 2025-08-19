import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SectionTitle from './../SectionTitle/SectionTitle';
import { ChevronLeft, ChevronRight } from "lucide-react";

// Custom Arrow Components (solid dark background, white icon, no shadow)
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 right-[-41px] z-10 transform -translate-y-1/2 bg-[#333] rounded-full p-1 flex items-center justify-center"
      onClick={onClick}
      aria-label="Next"
      type="button"
    >
      <ChevronRight className="w-7 h-7 text-white" strokeWidth={5} />
    </button>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 left-[-40px] z-10 transform -translate-y-1/2 bg-[#333] rounded-full p-1 flex items-center justify-center"
      onClick={onClick}
      aria-label="Previous"
      type="button"
    >
      <ChevronLeft className="w-7 h-7 text-white" strokeWidth={5} />
    </button>
  );
};

const Categories = () => {

    const categories = [
        {
            title: 'Wing Chair',
            products: '3,584 Products',
            image: 'assets/categories/categories_1.png',
        },
        {
            title: 'Kids wear',
            products: '157 Products',
            image: 'assets/categories/category_7.jpg',
        },
        {
            title: 'Electornic',
            products: '154 Products',
            image: 'assets/categories/categories_6.jpg',
        },
        {
            title: 'Clothing',
            products: '154 Products',
            image: 'assets/categories/categories_5.jpg',
        },

    ];

    const settings = {
        className: "center",
        centerMode: true,
        infinite: true,
        centerPadding: "160px",
        slidesToShow: 3,
        speed: 500,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    return (
        <div>
            <div className="lg:container mx-auto ">
                <SectionTitle title="Top Categories" mb='mb-11'></SectionTitle>

                <div className="slider-container features_slider w-[1190px] h-full">
                    <Slider {...settings}>
                        {
                            categories?.map((category, index) => (
                                <div key={index} className="p-4 h-[424px]">
                                    <div className="feature_image mb-4 relative">
                                        <img className="w-full h-[424px] rounded-lg object-cover" src={category?.image} alt={category?.title} />
                                        <div className="absolute bottom-0 left-0 w-full h-[85px] bg-[#000000] bg-opacity-50 flex flex-col justify-center p-4">
                                            <h4 className="text-xl text-white font-semibold font-inter mb-2 capitalize">{category?.title}</h4>
                                            <p className="text-sm text-white capitalize font-normal font-inter">{category?.products}</p>
                                        </div>
                                    </div>

                                </div>
                            ))
                        }
                    </Slider>
                </div>

            </div>
        </div>
    );
};

export default Categories;