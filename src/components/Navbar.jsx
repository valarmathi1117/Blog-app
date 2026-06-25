import { NavLink } from "react-router-dom";
import { FaPenNib } from "react-icons/fa";

const Navbar = ({ darkMode, toggleTheme }) => {
  return (
    <nav
      className={
        darkMode
          ? "sticky top-0 z-50 bg-gray-800 border-b border-gray-700 text-white"
          : "sticky top-0 z-50 bg-white border-b border-gray-200 text-black"
      }
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-indigo-600"
        >
          <FaPenNib />
          <span>Blogify</span>
        </NavLink>

        <div className="flex items-center gap-4">

          <NavLink
            to="/"
            className="font-medium hover:text-indigo-600"
          >
            Home
          </NavLink>

          <NavLink
            to="/create"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Create Post
          </NavLink>

          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;