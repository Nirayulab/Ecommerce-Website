import React from "react";
import { Link } from "react-router-dom";

const TopRated = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center p-6">
      <h1 className="text-4xl font-bold text-[#029fae] mb-4">Top Rated Products</h1>
      <p className="text-lg text-gray-700 mb-6">Here you will find the most popular and highly rated products!</p>
      <div className="flex flex-wrap gap-2 justify-center mt-8">
        <Link to="/error400" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">400</Link>
        <Link to="/error401" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">401</Link>
        <Link to="/error403" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">403</Link>
        <Link to="/error404" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">404</Link>
        <Link to="/error405" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">405</Link>
        <Link to="/error429" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">429</Link>
      </div>
    </div>
  );
};

export default TopRated; 