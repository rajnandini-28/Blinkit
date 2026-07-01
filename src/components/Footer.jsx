// components/Footer.jsx

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f8f8f8] mt-16 border-t">

      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Useful Links */}
          <div>

            <h2 className="text-xl font-bold mb-5">
              Useful Links
            </h2>

            <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">

              <p>About</p>
              <p>Careers</p>
              <p>Blog</p>
              <p>Press</p>
              <p>Lead</p>
              <p>Value</p>
              <p>Privacy</p>
              <p>Terms</p>
              <p>FAQs</p>
              <p>Security</p>
              <p>Mobile</p>
              <p>Contact</p>

            </div>

          </div>

          {/* Categories */}
          <div className="md:col-span-2">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-bold">
                Categories
              </h2>

              <button className="text-green-600 font-semibold text-sm">
                See all
              </button>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm text-gray-600">

              <p>Vegetables & Fruits</p>
              <p>Dairy & Breakfast</p>
              <p>Munchies</p>
              <p>Cold Drinks</p>
              <p>Instant Food</p>
              <p>Tea & Coffee</p>
              <p>Bakery & Biscuits</p>
              <p>Sweet Tooth</p>
              <p>Atta, Rice & Dal</p>
              <p>Masala & Oil</p>
              <p>Sauces & Spreads</p>
              <p>Chicken & Meat</p>
              <p>Organic & Premium</p>
              <p>Baby Care</p>
              <p>Pharma & Wellness</p>
              <p>Cleaning Essentials</p>

            </div>

          </div>

        </div>

        {/* Middle */}
        <div className="border-t mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © Blinkit Clone 2026 All rights reserved.
          </p>

          {/* App Buttons */}
          <div className="flex items-center gap-3">

            <p className="font-semibold text-sm">
              Download App
            </p>

            <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
              App Store
            </button>

            <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
              Google Play
            </button>

          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">

            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">
              <FaFacebookF />
            </div>

            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">
              <FaTwitter />
            </div>

            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">
              <FaInstagram />
            </div>

            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">
              <FaLinkedinIn />
            </div>

          </div>

        </div>

        {/* Bottom Text */}
        <p className="text-gray-500 text-xs mt-8 leading-6">

          Blinkit Clone is a demo grocery delivery website made using
          React JS and Tailwind CSS. Products, categories, and
          design are inspired by Blinkit UI for learning purposes only.

        </p>

      </div>

    </footer>
  );
}