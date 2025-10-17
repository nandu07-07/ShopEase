import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (category) => {
    setOpenDropdown(openDropdown === category ? null : category);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          <Link to="/">ShopEase</Link>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 mx-6 max-w-lg">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-blue-600">
            🔍
          </button>
        </div>

        {/* Right side: Login, Wishlist, Register, Cart */}
        <div className="flex items-center space-x-6 text-gray-700 font-medium">
          <Link to="#" className="hover:text-blue-600">Login</Link>
          <Link to="#" className="flex items-center space-x-1 hover:text-blue-600 relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 010 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span>Wishlist</span>
          </Link>
          <Link to="#" className="hover:text-blue-600">Register</Link>
          <Link to="#" className="relative hover:text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4"
              />
              <circle cx="7" cy="21" r="1" />
              <circle cx="17" cy="21" r="1" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Categories Menu below search bar */}
      <div className="bg-gray-50 shadow-inner mt-4">
        <div className="container mx-auto px-6">
          <ul className="flex space-x-8 text-gray-700 font-medium py-3 relative">
            <li>
              <Link to="/" className="hover:text-blue-600">Home</Link>
            </li>

            {/* Groceries */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("groceries")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Groceries</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "groceries" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "groceries" && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/groceries" className="block px-4 py-2 hover:bg-gray-100">Fruits & Vegetables</Link></li>
                    <li><Link to="/groceries" className="block px-4 py-2 hover:bg-gray-100">Dairy & Eggs</Link></li>
                    <li><Link to="/groceries" className="block px-4 py-2 hover:bg-gray-100">Beverages</Link></li>
                    <li><Link to="/groceries" className="block px-4 py-2 hover:bg-gray-100">Snacks</Link></li>
                    <li><Link to="/groceries" className="block px-4 py-2 hover:bg-gray-100">Bakery</Link></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Fashion */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("fashion")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Fashion</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "fashion" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "fashion" && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/fashion" className="block px-4 py-2 hover:bg-gray-100">Men</Link></li>
                    <li><Link to="/fashion" className="block px-4 py-2 hover:bg-gray-100">Women</Link></li>
                    <li><Link to="/fashion" className="block px-4 py-2 hover:bg-gray-100">Kids</Link></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Electronics */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("electronics")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Electronics</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "electronics" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "electronics" && (
                <div className="absolute left-0 mt-2 w-52 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/electronics" className="block px-4 py-2 hover:bg-gray-100">Mobile Phones</Link></li>
                    <li><Link to="/electronics" className="block px-4 py-2 hover:bg-gray-100">Laptops</Link></li>
                    <li><Link to="/electronics" className="block px-4 py-2 hover:bg-gray-100">Cameras</Link></li>
                    <li><Link to="/electronics" className="block px-4 py-2 hover:bg-gray-100">Audio</Link></li>
                    <li><Link to="/electronics" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Beauty */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("beauty")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Beauty</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "beauty" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "beauty" && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/beauty" className="block px-4 py-2 hover:bg-gray-100">Makeup</Link></li>
                    <li><Link to="/beauty" className="block px-4 py-2 hover:bg-gray-100">Skincare</Link></li>
                    <li><Link to="/beauty" className="block px-4 py-2 hover:bg-gray-100">Fragrances</Link></li>
                    <li><Link to="/beauty" className="block px-4 py-2 hover:bg-gray-100">Hair Care</Link></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Home Appliances */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("homeAppliances")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Home Appliances</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "homeAppliances" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "homeAppliances" && (
                <div className="absolute left-0 mt-2 w-52 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/home-appliances" className="block px-4 py-2 hover:bg-gray-100">Kitchen Appliances</Link></li>
                    <li><Link to="/home-appliances" className="block px-4 py-2 hover:bg-gray-100">Cleaning Devices</Link></li>
                    <li><Link to="/home-appliances" className="block px-4 py-2 hover:bg-gray-100">Heating & Cooling</Link></li>
                    <li><Link to="/home-appliances" className="block px-4 py-2 hover:bg-gray-100">Smart Home</Link></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Sports */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("sports")}
                className="hover:text-blue-600 flex items-center space-x-1 focus:outline-none"
              >
                <span>Sports</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 transform ${openDropdown === "sports" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === "sports" && (
                <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md z-10">
                  <ul className="py-2 text-gray-700">
                    <li><Link to="/sports" className="block px-4 py-2 hover:bg-gray-100">Fitness</Link></li>
                    <li><Link to="/sports" className="block px-4 py-2 hover:bg-gray-100">Outdoor</Link></li>
                    <li><Link to="/sports" className="block px-4 py-2 hover:bg-gray-100">Team Sports</Link></li>
                    <li><Link to="/sports" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link></li>
                  </ul>
                </div>
              )}
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
