import Banner from "../../Components/Banner/Banner";
import Delivery from "../../Components/Delivery/Delivery";
import Brand from "../../Components/Brand/Brand";
import Features from "../../Components/Features/Features";
import Categories from "../../Components/Categories/Categories";
import Product from "../../Components/Product/Product";
import Recent from "../../Components/Recent/Recent";
const Home = () => {
  return (
    <div>
      <div className="w-full min-h-[850px] bg-[#f0f2f3] flex items-center justify-center rounded-b-3xl">
        <Banner></Banner>
      </div>

      <div className="w-full min-h[#150px] bg-white shadow-md">
        <Delivery></Delivery>
      </div>
      <div className="brand flex items-center h-[171px] justify-center w-full mt-8 mb-8">
        <Brand></Brand>
      </div>

      <div className="w-full flex items-center justify-center mb-[80px]">
        <Features></Features>
      </div>

      <div className="w-full flex items-center justify-center mb-[80px]">
        <Categories></Categories>
      </div>

      <div className="w-full flex items-center justify-center pb-[80px]">
        <Product></Product>
      </div>
      <div className="w-full flex items-center justify-center pb-[80px] pt-[80px]">
        <Recent></Recent>
      </div>
    </div>
  );
};

export default Home;
