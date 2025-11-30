import { type ReactNode } from "react";
import { Link } from "react-router";

export const PublicLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm p-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="text-xl font-semibold text-gray-800 hover:text-blue-600">
            Router SPA
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
};
