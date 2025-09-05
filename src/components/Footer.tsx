import React from "react";
import { Link } from "react-router-dom";
// import { Linkedin, Instagram, Facebook } from "lucide-react";

// const XIcon = () => (
//   <svg
//     viewBox="0 0 24 24"
//     className="w-5 sm:w-6 h-5 sm:h-6 fill-current"
//     aria-label="X"
//   >
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//   </svg>
// );

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Caring Oracle
            </h3>
            <p className="text-sm sm:text-base text-gray-400">
              Connecting quality caregivers with those in need.
            </p>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy"
                  className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          {/* <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Connect With Us
            </h3>
            <div className="flex justify-center sm:justify-start space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="X"
              >
                <XIcon />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 sm:w-6 h-5 sm:h-6" />
              </a>
            </div>
          </div> */}
        </div>
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} CaringOracle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
