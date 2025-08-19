import { Link } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

const Error403 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#fff0f0] text-center p-6">
    <LockKeyhole size={64} className="text-red-500 mb-4" />
    <h1 className="text-6xl font-bold text-red-700 mb-2">403</h1>
    <p className="text-2xl font-semibold text-red-800 mb-2">Forbidden</p>
    <p className="text-red-700 mb-6 max-w-md mx-auto">
      Sorry, you do not have permission to access this page or resource.
    </p>
    <div className="flex flex-wrap gap-2 justify-center mt-4">
      <Link to="/error400" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">400</Link>
      <Link to="/error401" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">401</Link>
      <Link to="/error404" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">404</Link>
      <Link to="/error405" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">405</Link>
      <Link to="/error429" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">429</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error403; 