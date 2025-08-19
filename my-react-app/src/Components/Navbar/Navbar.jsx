import {
  ShoppingBag,
  Check,
  Heart,
  Info,
  Menu,
  Search,
  ShoppingCart,
  User,
  Globe,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import Cart from "../Cart/Cart";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useContext(CartContext);

  return (
   <div className="w-full">
  {/* Top Bar */}
  <div className="bg-[#272343] h-auto w-full px-4">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center sm:h-[45px] py-2 sm:py-0 gap-2">
      
      {/* Left Text */}
      <p className="w-fit flex items-center gap-2 text-sm text-white">
        <Check size={16} /> Free delivery above +Rs1000 Shopping
      </p>
      
      {/* Right Side */}
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-white">
        
        {/* Language Selector */}
        <div className="flex items-center gap-1">
          <Globe size={16} />
          <select className="bg-[#272343] text-white outline-none">
            <option>ENG</option>
            <option>Nepali</option>
          </select>
        </div>

        {/* FAQs */}
        <Link to="#" className="hover:underline">FAQs</Link>

        {/* Help Link */}
        <Link to="#" className="flex items-center gap-1 hover:underline">
          <Info size={16} /> Need help
        </Link>
      </div>
    </div>
    </div>

      {/* Middle Bar */}
      <div className="bg-[#f0f2f3] py-4 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 items-center gap-4">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 text-black">
            <ShoppingBag color="#029fae" size={28} />
            DNASE
          </Link>

          <form className="hidden bg-white md:block relative w-full max-w-[443px]">
            <input
              type="text"
              placeholder="I am searching for..."
              className="w-full h-11 rounded pl-4 pr-10 text-sm"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
              <Search color="#272343" size={20} />
            </button>
          </form>

          <div className="flex justify-end items-center gap-2">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="btn btn-sm flex items-center gap-1 relative hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart size={18} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#029fae] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
            <button className="btn btn-sm">
              <Heart size={18} />
            </button>

            {/* User Dropdown */}
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-sm">
                <User size={18} />
              </div>
              <ul className="dropdown-content menu p-2 bg-base-100 rounded-box shadow z-10">
                <li>
                  <Link to="/auth/login">Account</Link>
                </li>
                <li>
                  <Link to="/Pages/Error">Logout</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
       <div className="bg-white border-b border-[#e1e3e5] px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-3">
        {/* Dropdown */}
        <div className="relative">
          <button
            className="btn btn-sm flex items-center gap-1"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Menu size={18} /> All Categories
          </button>

          {isDropdownOpen && (
            <ul className="absolute top-full z-10 mt-2 bg-base-100 rounded-box w-64 p-2 shadow">
              <li onClick={() => setIsDropdownOpen(false)}>
                <Link to="/productpages/smartphone" className="text-sm">Electronics</Link>
              </li>
              <li onClick={() => setIsDropdownOpen(false)}>
                <NavLink to="/productpages/Clothing" className="text-sm">Clothing</NavLink>
              </li>
              <li onClick={() => setIsDropdownOpen(false)}>
                <NavLink to="/home-garden" className="text-sm">Home & Garden</NavLink>
              </li>
              <li onClick={() => setIsDropdownOpen(false)}>
                <NavLink to="/sports" className="text-sm">Sports</NavLink>
              </li>
              <li onClick={() => setIsDropdownOpen(false)}>
                <NavLink to="/beauty" className="text-sm">Beauty</NavLink>
              </li>
            </ul>
          )}
          </div>
    

          {/* Main Nav Links */}
          <nav className="flex flex-wrap gap-6 text-sm font-medium ">
            <NavLink to="/" className="text-[#029fae]">Home</NavLink>
            <NavLink to="/top-rated" className="text-[#636270]">Top Rated</NavLink>
            <NavLink to="/kids-wear" className="text-[#636270]">Kids Wear</NavLink>
            <NavLink to="/mens-wear" className="text-[#636270]">Mens Wear</NavLink>
            <NavLink to="/productpages/smartphone" className="text-[#636270]">Electronics</NavLink>
          </nav>
        </div>
      </div>
      
      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Navbar;
