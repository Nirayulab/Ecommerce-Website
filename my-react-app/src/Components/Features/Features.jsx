import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";

const Features = () => {
    const { addToCart } = useContext(CartContext);
    const features = [
        {
            title: 'library stool',
            status: 'New',
            price: 'Rs250',
            image: 'assets/features/product_1.png',
            currentPrice: 'Rs200',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: 'Rs500',
            image: 'assets/features/product_2.png',
        },
        {
            title: 'library stool Chair',
            price: 'Rs250',
            image: 'assets/features/product_3.png',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: 'Rs750',
            image: 'assets/features/product_4.png',
            currentPrice: 'Rs500',
        },
        {
            title: 'library stool',
            status: 'New',
            price: 'Rs1000',
            image: 'assets/features/product_1.png',
            currentPrice: 'Rs500',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: 'Rs250',
            image: 'assets/features/product_2.png',
        },
        {
            title: 'library stool Chair',
            price: 'Rs250',
            image: 'assets/features/product_3.png',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: 'Rs250',
            image: 'assets/features/product_4.png',
            currentPrice: 'Rs200',
        },
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3
    };
    const handleAddToCart = (feature) => {
        addToCart(feature);
        
        alert(`${feature.title} added to cart!`);
    };
    return (
        <div>
            <div className="lg:container mx-auto pl-[45px]">
                <SectionTitle title="Featured Products" mb='mb-11'></SectionTitle>

                <div className="slider-container features_slider w-full h-full ">
                    <Slider {...settings}>
                        {
                            features?.map((feature, index) => (
                                <div key={index} className="p-4">
                                    <div className="feature_image mb-3 relative w-[330px]">
                                        <img className="w-[330px] h-auto object-cover" src={feature?.image} alt={feature?.title} />
                                        {
                                            feature?.status && (
                                                <div className="absolute top-4 left-4 bg-[#007580] text-white px-2 py-1 rounded-lg">
                                                    <button className="text-sm font-inter font-normal">{feature?.status}</button>
                                                </div>
                                            )
                                        }                             
                                    </div>
                                    <div className="feature_content">
                                        <div className="flex items-center justify-between w-[85%]">
                                            <h4 className="text-base text-[#007580] capitalize font-inter font-normal mb-3">{feature?.title}</h4>
                                            <button 
                                                onClick={() => handleAddToCart(feature)}
                                                className="bg-[#25737a] h-[44px] w-[44px] rounded-lg flex items-center justify-center hover:bg-[#029fae] transition-colors cursor-pointer"
                                            >
                                                <ShoppingCart size='1.5rem' color="#fff" />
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
        </div>
    );
};

export default Features;