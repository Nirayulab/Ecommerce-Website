import { Link } from "react-router-dom";
import { Timer } from "lucide-react";

const Error429 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#fff6ed] text-center p-6">
    <Timer size={64} className="text-orange-500 mb-4" />
    <h1 className="text-6xl font-bold text-orange-700 mb-2">429</h1>
    <p className="text-2xl font-semibold text-orange-800 mb-2">Too Many Requests</p>
    <p className="text-orange-700 mb-6 max-w-md mx-auto">
      You are sending requests too quickly. Please slow down and try again in a moment.
    </p>
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      <Link to="/error400" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">400</Link>
      <Link to="/error401" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">401</Link>
      <Link to="/error403" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">403</Link>
      <Link to="/error404" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">404</Link>
      <Link to="/error405" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">405</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error429; 