import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const Error400 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#fff8f0] text-center p-6">
    <AlertTriangle size={64} className="text-yellow-500 mb-4" />
    <h1 className="text-6xl font-bold text-yellow-700 mb-2">400</h1>
    <p className="text-2xl font-semibold text-yellow-800 mb-2">Bad Request</p>
    <p className="text-yellow-700 mb-6 max-w-md mx-auto">
      Oops! Your request was malformed or missing required information. Please check your input and try again.
    </p>
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      <Link to="/error401" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">401</Link>
      <Link to="/error403" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">403</Link>
      <Link to="/error404" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">404</Link>
      <Link to="/error405" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">405</Link>
      <Link to="/error429" className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">429</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error400; 