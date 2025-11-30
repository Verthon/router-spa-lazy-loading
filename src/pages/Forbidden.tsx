import { Link, useNavigate } from "react-router";

export default function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="text-center">
      <div className="mb-8">
        <h1 className="text-9xl font-bold text-gray-300">403</h1>
        <h2 className="text-3xl font-semibold text-gray-800 mt-4">Access Forbidden</h2>
        <p className="text-gray-600 mt-4 max-w-md mx-auto">
          You don't have permission to access this resource. Please contact the administrator if you believe this is an error.
        </p>
      </div>

      <div className="flex gap-4 justify-center">
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go to Home
        </Link>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
