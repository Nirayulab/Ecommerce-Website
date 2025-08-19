import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../SectionTitle/SectionTitle";

// Custom Arrow Components (solid dark background, white icon, no shadow)
const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <button
        className="absolute top-1/2 right-[-25px] z-10 transform -translate-y-1/2 bg-[#333] rounded-full p-1 flex items-center justify-center"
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
        className="absolute top-1/2 left-[-25px] z-10 transform -translate-y-1/2 bg-[#333] rounded-full p-1 flex items-center justify-center"
        onClick={onClick}
        aria-label="Previous"
        type="button"
      >
        <ChevronLeft className="w-7 h-7 text-white" strokeWidth={5} />
      </button>
    );
  };

const Recent = () => {

   

    const features = [
        {
            title: 'library stool',
            status: 'New',
            price: '$250',
            image: 'assets/features/product_1.png',
            currentPrice: '$200',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: '$250',
            image: 'assets/features/product_2.png',
        },
        {
            title: 'library stool Chair',
            price: '$250',
            image: 'assets/features/product_3.png',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: '$250',
            image: 'assets/features/product_4.png',
            currentPrice: '$200',
        },
        {
            title: 'library stool',
            status: 'New',
            price: '$250',
            image: 'assets/features/product_1.png',
            currentPrice: '$200',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: '$250',
            image: 'assets/features/product_2.png',
        },
        {
            title: 'library stool Chair',
            price: '$250',
            image: 'assets/features/product_3.png',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: '$250',
            image: 'assets/features/product_4.png',
            currentPrice: '$200',
        },
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 3,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    return (
        <div className="lg:container mx-auto">

            <SectionTitle title="Recently Added" mb={'mb-11'} />
            

            <div className="slider-container features_slider w-full h-full pl-5.5">
                    <Slider {...settings}>
                        {
                            features?.map((feature, index) => (
                                <div key={index} className="p-4">
                                    <div className="feature_image mb-4 relative">
                                        <img className="w-full h-full object-cover" src={feature?.image} alt={feature?.title} />
                                        {
                                            feature?.status && (
                                                <div className="absolute top-4 left-4 bg-[#007580] text-white px-2 py-1 rounded-lg">
                                                    <button className="text-sm font-inter font-normal">{feature?.status}</button>
                                                </div>
                                            )
                                        }
                                    </div>
                                    <div className="feature_content">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-base text-[#007580] capitalize font-inter font-normal mb-4">{feature?.title}</h4>
                                            <button 
                                                onClick={() => handleAddToCart(feature)}
                                                className="bg-[#007580] h-[44px] w-[44px] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#005f69] transition-colors"
                                                aria-label="Add to cart"
                                            >
                                                <ShoppingCart size='1.5rem' color="#fff"  />
                                            </button>
                                        </div>
                                        <p className="text-xl flex items-center gap-2 text-[#272343] font-semibold font-inter ">
                                            {feature?.price} 
                                            {
                                                feature?.currentPrice && (
                                                    <span className="text-sm text-[#9a9caa] font-inter font-normal">{feature?.currentPrice}</span>
                                                )
                                            }
                                        </p>
                                    </div>
                                </div>
                            ))
                        }
                    </Slider>
                </div>

        </div>
    );
};

export default Recent;