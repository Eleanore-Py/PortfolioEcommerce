import Link from 'next/link';
import { Container } from '../support';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white border-t border-gray-800">
      <Container className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10">
                <img 
                  src="/logo.svg" 
                  alt="Trim Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-lg tracking-wide">TRIM</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium clothing collection with timeless black and white designs for every style. Quality meets elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-6 tracking-wider uppercase text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition duration-300">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-white mb-6 tracking-wider uppercase text-sm">Categories</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/?category=T-Shirt" className="hover:text-white transition duration-300">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/?category=Hoodie" className="hover:text-white transition duration-300">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/?category=Jacket" className="hover:text-white transition duration-300">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/?category=Jeans" className="hover:text-white transition duration-300">
                  Jeans
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-6 tracking-wider uppercase text-sm">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@ecommerce.com</li>
              <li>Phone: +62 123 456 789</li>
              <li>Address: Jakarta, Indonesia</li>
              <li className="pt-2 flex gap-3">
                <a href="#" className="hover:text-white transition">
                  FB
                </a>
                <a href="#" className="hover:text-white transition">
                  IG
                </a>
                <a href="#" className="hover:text-white transition">
                  TW
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {currentYear} ECOMMERCE. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
