import { type ReactNode } from "react";
import { NavLink } from "react-router";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4">
        <nav>
          <ul className="flex gap-6">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/process"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Process
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="flex-1 p-8">
        {children}
      </main>

      <footer className="bg-gray-800 text-white p-4">
        <nav>
          <ul className="flex gap-6">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/process"
                className={({ isActive }) =>
                  isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"
                }
              >
                Process
              </NavLink>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
};
