import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-8 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
        <div>
          <h2 className="font-bold text-xl mb-2">MyStore</h2>
          <p>Quality jewelry delivered to your door.</p>
        </div>

        <div className="mt-4 md:mt-0">
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul>
            <li><a href="/" className="hover:text-green-500">Home</a></li>
            <li><a href="/products" className="hover:text-green-500">Products</a></li>
            <li><a href="/contact" className="hover:text-green-500">Contact</a></li>
          </ul>
        </div>

        <div className="mt-4 md:mt-0">
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex space-x-4">
            <FaFacebookF className="hover:text-green-500 cursor-pointer" />
            <FaInstagram className="hover:text-green-500 cursor-pointer" />
            <FaTwitter className="hover:text-green-500 cursor-pointer" />
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-sm">&copy; {new Date().getFullYear()} MyStore. All rights reserved.</p>
    </footer>
  );
}
