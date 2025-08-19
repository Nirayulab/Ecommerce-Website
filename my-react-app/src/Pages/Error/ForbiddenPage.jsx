import { LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8f9fa] text-center px-4">
      <LockKeyhole size={64} className="text-red-500 mb-4" />
      <h1 className="text-5xl font-bold text-gray-800 mb-2">302 - Forbidden</h1>
      <p className="text-lg text-gray-600 mb-6">
        You do not have permission to access this page or resource.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-[#029fae] text-white rounded hover:bg-[#027e8c] transition"
      >
        Go Back to Homepage
      </Link>
    </div>
  );
};

export default Forbidden;
