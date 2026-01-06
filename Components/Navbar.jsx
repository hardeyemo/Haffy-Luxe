"use client";
import Link from "next/link";
import Image from "next/image";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const productCategories = [
  { name: "Ring", href: "/products?category=ring", image: "/images/r1.jpeg" },
  { name: "Bracelet", href: "/products?category=bracelet", image: "/images/1.jpeg" },
  { name: "Necklace", href: "/products?category=necklace", image: "/images/n1.jpeg" },
  { name: "Wristwatch", href: "/products?category=wristwatch", image: "/images/w1.jpeg" },
];

export default function Navbar() {
  const { cartItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md sticky top-0 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/Logo.png"
              alt="Haffy Luxe Logo"
              width={80}
              height={40}
              priority
              className="object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-semibold">
            <Link
              href="/"
              className="hover:text-green-700 transition duration-300 relative group"
            >
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300"></span>
            </Link>

            {/* Product Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button className="hover:text-green-700 transition duration-300 relative group font-medium">
                Products
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300"></span>
              </button>

              {productsOpen && (
                <div className="absolute top-10 left-0 w-72 bg-white shadow-xl rounded-lg py-4 z-50 grid grid-cols-2 gap-4 p-4">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className="flex flex-col items-center gap-2 hover:bg-gray-50 p-2 rounded-lg transition transform hover:scale-105"
                    >
                      <div className="w-16 h-16 relative">
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          width={64}
                          height={64}
                          className="object-cover rounded-full"
                        />
                      </div>
                      <span className="font-medium text-sm">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="hover:text-green-700 transition duration-300 relative group"
            >
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/contact"
              className="hover:text-green-700 transition duration-300 relative group"
            >
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link href="/checkout" className="relative">
              <FiShoppingCart size={24} className="cursor-pointer text-gray-700 hover:text-green-700 transition" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                  {totalQuantity}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-200 transition"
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

          {/* Mobile Products */}
          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100"
            >
              Products
            </button>
            {productsOpen && (
              <div className="pl-4 grid grid-cols-2 gap-2">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className="flex flex-col items-center hover:bg-gray-50 p-2 rounded transition transform hover:scale-105"
                  >
                    <Image src={cat.image} alt={cat.name} width={48} height={48} className="object-cover rounded-full"/>
                    <span className="text-sm">{cat.name}</span>
                  </Link>
                ))}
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
