import { Link } from "react-router-dom";
import { Hand } from "lucide-react";

const Error405 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#f6f0ff] text-center p-6">
    <Hand size={64} className="text-purple-500 mb-4" />
    <h1 className="text-6xl font-bold text-purple-700 mb-2">405</h1>
    <p className="text-2xl font-semibold text-purple-800 mb-2">Method Not Allowed</p>
    <p className="text-purple-700 mb-6 max-w-md mx-auto">
      The method you tried to use is not allowed for this resource. Please check and try again.
    </p>
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      <Link to="/error400" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">400</Link>
      <Link to="/error401" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">401</Link>
      <Link to="/error403" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">403</Link>
      <Link to="/error404" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">404</Link>
      <Link to="/error429" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">429</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error405; 