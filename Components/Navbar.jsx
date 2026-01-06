"use client";
import Link from "next/link";
import Image from "next/image";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useState } from "react";


export default function Navbar() {
  const { cartItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className=" flex justify-between h-16 items-center">

          {/* Logo */}

          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/Logo.png"
              alt="Haffy Luxe Logo"
              width={60}
              height={30}
              priority
              className="object-contain"
            />
          </Link>


          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link href="/" className="hover:text-green-700">Home</Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button className="hover:text-green-700 font-medium">Products</button>

              {productsOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded py-2 w-40 z-50">
                  <Link href="/products?category=ring" className="block px-4 py-2 hover:bg-gray-100">Ring</Link>
                  <Link href="/products?category=bracelet" className="block px-4 py-2 hover:bg-gray-100">Bracelet</Link>
                  <Link href="/products?category=necklace" className="block px-4 py-2 hover:bg-gray-100">Necklace</Link>
                  <Link href="/products?category=wristwatch" className="block px-4 py-2 hover:bg-gray-100">Wristwatch</Link>
                </div>
              )}
            </div>

            <Link href="/about" className="hover:text-green-700">About</Link>
            <Link href="/contact" className="hover:text-green-700">Contact</Link>
          </div>

          {/* Cart Icon & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Link href="/checkout" className="relative">
              <FiShoppingCart size={24} className="cursor-pointer" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 pointer-events-none">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-200"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-2 pt-2 pb-4 space-y-1">
          <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-100">Home</Link>

          {/* Mobile Products Dropdown */}
          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100"
            >
              Products
            </button>
            {productsOpen && (
              <div className="pl-4">
                <Link href="/products?category=ring" className="block px-3 py-1 hover:bg-gray-100">Ring</Link>
                <Link href="/products?category=bracelet" className="block px-3 py-1 hover:bg-gray-100">Bracelet</Link>
                <Link href="/products?category=necklace" className="block px-3 py-1 hover:bg-gray-100">Necklace</Link>
                <Link href="/products?category=wristwatch" className="block px-3 py-1 hover:bg-gray-100">Wristwatch</Link>
              </div>
            )}
          </div>

          <Link href="/about" className="block px-3 py-2 rounded hover:bg-gray-100">About</Link>
          <Link href="/contact" className="block px-3 py-2 rounded hover:bg-gray-100">Contact</Link>
        </div>
      )}
    </nav>
  );
}
