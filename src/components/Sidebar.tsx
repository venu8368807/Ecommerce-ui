import React from "react";

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white shadow-md p-4 hidden md:block">
      <h2 className="text-lg font-semibold mb-4">Hot Deals</h2>

      {/* Categories */}
      <ul className="space-y-2 mb-6">
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Nike</li>
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Adidas</li>
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Puma</li>
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Reebok</li>
      </ul>

      {/* Price Range */}
      <h3 className="font-semibold mb-2">Price</h3>
      <p className="text-gray-600 mb-4">$10.00 - $150.00</p>

      {/* Colors */}
      <h3 className="font-semibold mb-2">Color</h3>
      <div className="flex space-x-2 mb-6">
        <span className="w-6 h-6 rounded-full bg-black cursor-pointer"></span>
        <span className="w-6 h-6 rounded-full bg-red-500 cursor-pointer"></span>
        <span className="w-6 h-6 rounded-full bg-blue-500 cursor-pointer"></span>
        <span className="w-6 h-6 rounded-full bg-yellow-500 cursor-pointer"></span>
      </div>

      {/* Brand */}
      <h3 className="font-semibold mb-2">Brand</h3>
      <ul className="space-y-2">
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Nike</li>
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Adidas</li>
        <li className="text-gray-700 hover:text-blue-600 cursor-pointer">Puma</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
