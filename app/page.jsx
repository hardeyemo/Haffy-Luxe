"use client";
import Link from "next/link";
import Image from "next/image";

const featuredProducts = [
  { id: 1, name: "Bracelet", price: 3000, image: "/images/1.jpeg" },
  { id: 2, name: "Bracelet", price: 3000, image: "/images/2.jpeg" },
  { id: 3, name: "Bracelet", price: 3000, image: "/images/3.jpeg" },
  { id: 4, name: "Bracelet", price: 3000, image: "/images/4.jpeg" },
  { id: 5, name: "Bracelet", price: 3000, image: "/images/5.jpeg" },
  { id: 6, name: "Bracelet", price: 3000, image: "/images/6.jpeg" },
  { id: 7, name: "Bracelet", price: 3000, image: "/images/7.jpeg" },
  { id: 8, name: "Bracelet", price: 3000, image: "/images/8.jpeg" },
  { id: 9, name: "Necklace", price: 3000, image: "/images/n1.jpeg" },
  { id: 10, name: "Necklace", price: 3000, image: "/images/n2.jpeg" },
  { id: 11, name: "Necklace", price: 3000, image: "/images/n3.jpeg" },
  { id: 12, name: "Necklace", price: 3000, image: "/images/n4.jpeg" },
  { id: 13, name: "Wristwatch", price: 3000, image: "/images/w4.jpeg" },
  { id: 14, name: "Wristwatch", price: 3000, image: "/images/w3.jpeg" },
  { id: 15, name: "Wristwatch", price: 3000, image: "/images/w2.jpeg" },
  { id: 16, name: "Wristwatch", price: 3000, image: "/images/w1.jpeg" },
  { id: 17, name: "Bracelet", price: 3000, image: "/images/17.jpeg" },
  { id: 18, name: "Ring", price: 3000, image: "/images/r3.jpeg" },
  { id: 19, name: "Ring", price: 3000, image: "/images/r2.jpeg" },
  { id: 20, name: "Ring", price: 3000, image: "/images/r1.jpeg" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[green]">

      {/* Hero Section */}
      <section className="relative bg-green-700 text-white h-[500px] flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Your Style
          </h1>
          <p className="mb-6 text-lg md:text-2xl">
            Shop the best Jewelry in Nigeria
          </p>
          <Link
            href="/products"
            className="bg-white text-green-700 font-bold px-6 py-3 cursor-pointer rounded hover:bg-[green] transition"
          >
            Shop Now
          </Link>
        </div>
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/images/Rectangle 615 (1).png" // Add a hero background image in public/images
            alt="Hero Background"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-[90%] mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded shadow hover:shadow-lg transition overflow-hidden"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
                className="object-cover w-full h-64"
              />
              <div className="p-4">
                <h3 className="font-bold mb-2">{product.name}</h3>
                <p className="text-green-700 font-semibold">₦{product.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <Link href="/products?category=necklace" className="bg-white rounded shadow hover:shadow-lg transition p-6 text-center">
            Necklace
          </Link>
          <Link href="/products?category=wristwatch" className="bg-white rounded shadow hover:shadow-lg transition p-6 text-center">
            wristwatch
          </Link>
          <Link href="/products?category=ring" className="bg-white rounded shadow hover:shadow-lg transition p-6 text-center">
            Ring
          </Link>
          <Link href="/products?category=bracelet" className="bg-white rounded shadow hover:shadow-lg transition p-6 text-center">
            Bracelet
          </Link>
        </div>
      </section>

    </div>
  );
}
