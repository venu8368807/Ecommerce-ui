import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-50 text-gray-700 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1 */}
        <div>
          <h2 className="font-bold text-lg mb-3">E-Comm</h2>
          <p className="text-sm">Since the 1500s, when an unknown printer took a galley of type.</p>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="font-semibold mb-3">Follow Us</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-600">Facebook</a></li>
            <li><a href="#" className="hover:text-blue-600">Twitter</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="font-semibold mb-3">Our Offers</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-600">New Arrivals</a></li>
            <li><a href="#" className="hover:text-blue-600">Discounts</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h2 className="font-semibold mb-3">Contact Us</h2>
          <p className="text-sm">123, Main Street<br />Bengaluru, India</p>
          <p className="text-sm mt-2">support@ecomm.com</p>
        </div>
      </div>

      <div className="text-center mt-8 text-sm text-gray-500">
        © {new Date().getFullYear()} E-Comm. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
