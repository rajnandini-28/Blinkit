// components/Header.jsx

import { FiSearch } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-[#f7c600] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 gap-4">
        
        {/* Logo */}
        <div>
          <h1 className="text-3xl font-black text-green-700">
            blinkit
          </h1>
          <p className="text-xs font-medium">
            10 minutes delivery
          </p>
        </div>

        {/* Search */}
        <div className="flex-1 hidden md:flex">
          <div className="bg-white flex items-center px-4 py-3 rounded-xl w-full">
            <FiSearch className="text-gray-500 text-xl" />
            <input
              type="text"
              placeholder="Search groceries..."
              className="w-full outline-none ml-3"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button className="font-semibold">
            Login
          </button>

          <button className="bg-green-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold">
            <FaShoppingCart />
            Cart
          </button>
        </div>
      </div>
    </header>
  );
}