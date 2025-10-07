import { Link, useLocation } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-green-700 hover:text-green-800 transition-colors">
            <Sprout className="w-8 h-8" />
            <span className="font-bold text-xl">Crop Prediction System</span>
          </Link>

          <div className="flex space-x-8">
            <Link
              to="/"
              className={`${
                isActive('/') ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-700'
              } transition-colors pb-1`}
            >
              Home
            </Link>
            <Link
              to="/yield"
              className={`${
                isActive('/yield') ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-700'
              } transition-colors pb-1`}
            >
              Yield Prediction
            </Link>
            <Link
              to="/price"
              className={`${
                isActive('/price') ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-700'
              } transition-colors pb-1`}
            >
              Price Prediction
            </Link>
            <Link
              to="/about"
              className={`${
                isActive('/about') ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-600 hover:text-green-700'
              } transition-colors pb-1`}
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
