import { type ReactNode } from "react";
import { NavLink } from "react-router";

export const ProcessLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4">
        <nav>
          <NavLink
            to="/"
            className="text-white hover:text-blue-300"
          >
            &larr; Back to Homepage
          </NavLink>
        </nav>
      </header>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};
