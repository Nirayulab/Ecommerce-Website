import { Link } from "react-router-dom";

const Error401 = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-6">
    <h1 className="text-6xl font-bold text-[#272343] mb-4">401</h1>
    <p className="text-2xl font-semibold text-gray-800 mb-2">Unauthorized</p>
    <p className="text-gray-600 mb-6">You're not logged in or your session has expired.</p>
    <div className="flex flex-wrap gap-2 justify-center">
      <Link to="/error400" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">400</Link>
      <Link to="/error403" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">403</Link>
      <Link to="/error404" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">404</Link>
      <Link to="/error405" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">405</Link>
      <Link to="/error429" className="px-4 py-2 bg-[#636270] text-white rounded hover:bg-[#4a495a]">429</Link>
      <Link to="/top-rated" className="px-4 py-2 bg-[#029fae] text-white rounded hover:bg-[#027b8d]">Top Rated</Link>
    </div>
  </div>
);

export default Error401; 