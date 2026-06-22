import React, { useState } from "react";
import { BiMenu } from "react-icons/bi";
// import { Menu } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#1A1919] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}

        <img
          src="/logo.png"
          alt="Logo"
          className="h-10 w-auto"
        />

        {/* Desktop Menu */}

        <ul className="hidden md:flex gap-8 lg:gap-10 text-white">
          <li className="cursor-pointer hover:text-red-500 transition">
            Events
          </li>

          <li className="cursor-pointer hover:text-red-500 transition">
            Programs
          </li>

          <li className="cursor-pointer hover:text-red-500 transition">
            Community
          </li>

          <li className="cursor-pointer hover:text-red-500 transition">
            Partner
          </li>
        </ul>

        {/* Desktop Buttons */}

        <div className="hidden md:flex gap-4">
          <button className="border border-white px-4 lg:px-5 py-2 text-white rounded-lg hover:bg-white hover:text-black transition">
            Login
          </button>

          <button className="bg-red-500 px-4 lg:px-5 py-2 rounded-lg text-white hover:bg-red-600 transition">
            Register Now
          </button>
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ?  "X" : <BiMenu/>} 
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="md:hidden bg-[#1A1919] border-t border-zinc-800 px-4 py-6">
          <ul className="flex flex-col gap-5 text-white">
            <li className="cursor-pointer hover:text-red-500 transition">
              Events
            </li>

            <li className="cursor-pointer hover:text-red-500 transition">
              Programs
            </li>

            <li className="cursor-pointer hover:text-red-500 transition">
              Community
            </li>

            <li className="cursor-pointer hover:text-red-500 transition">
              Partner
            </li>
          </ul>

          <div className="flex flex-col gap-3 mt-6">
            <button className="border border-white py-3 text-white rounded-lg">
              Login
            </button>

            <button className="bg-red-500 py-3 rounded-lg text-white">
              Register Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;