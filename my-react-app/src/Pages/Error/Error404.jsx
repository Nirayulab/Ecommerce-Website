import { Link } from "react-router-dom";
import { Search } from "lucide-react";

const Error404 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#f0f2f3] text-center p-6">
    <Search size={64} className="text-gray-500 mb-4" />
    <h1 className="text-6xl font-bold text-gray-700 mb-2">404</h1>
    <p className="text-2xl font-semibold text-gray-800 mb-2">Not Found</p>
    <p className="text-gray-600 mb-6 max-w-md mx-auto">
      The page or resource you are looking for doesn't exist or has been moved.
    </p>
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      <Link to="/error400" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">400</Link>
      <Link to="/error401" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">401</Link>
      <Link to="/error403" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">403</Link>
      <Link to="/error405" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">405</Link>
      <Link to="/error429" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">429</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error404; 