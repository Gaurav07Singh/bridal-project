import { Package, Headphones, Truck, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <>
      <div className="bg-rose-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <Package className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-sm">EASY RETURNS</h4>
                <p className="text-xs opacity-90">7-day hassle-free return policy</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Headphones className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-sm">24/7 SUPPORT</h4>
                <p className="text-xs opacity-90">We're here to chat & email support</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Truck className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-sm">FREE SHIPPING</h4>
                <p className="text-xs opacity-90">On all prepaid orders above 5000</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <CreditCard className="w-10 h-10" />
              <div>
                <h4 className="font-semibold text-sm">SECURE PAYMENTS</h4>
                <p className="text-xs opacity-90">All secure & UPI available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacing section with website background color */}
      <div className="bg-[#FFFBEB] py-8"></div>

      <footer className="bg-rose-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-serif mb-4">HAI Bridals</h3>
              <p className="text-sm text-gray-300">
                Your one-stop shop in Downtown Jammu with an Indian Jammu for premium bridal chooras, kaleeras, jutti, clutches, and bangles
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">OUR COMPANY</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blogs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    All products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">CUSTOMER SERVICE</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Return Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">CONNECT</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Boutique
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Sitemap
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Join
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-rose-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 HAI Bridals. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
