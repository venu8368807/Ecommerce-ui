import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Left: Logo */}
          <div className="flex items-center">
            <span className="text-xl font-bold text-blue-600">E-Comm</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Bag</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Sneakers</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Belt</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Contact</a>
          </div>

          {/* Right: Cart */}
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" 
                 fill="none" viewBox="0 0 24 24" 
                 stroke="currentColor" 
                 className="w-6 h-6 text-gray-700">
              <path strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007 17h10a1 1 0 00.95-.68L20 9M7 13h10" />
            </svg>
            <span className="text-gray-700 font-medium">$0.00</span>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" 
                   className="h-6 w-6"
                   fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-4 pt-2 pb-3 space-y-2">
          <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">Home</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">Bag</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">Sneakers</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">Belt</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 font-medium">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
