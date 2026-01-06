"use client";
import ProductCard from "../../components/ProductCard";

const products = [
  { id: 1, name: "Bracelet", price: 3000, image: "/images/1.jpeg", category: "bracelet" },
  { id: 2, name: "Bracelet", price: 3000, image: "/images/2.jpeg", category: "bracelet" },
  { id: 3, name: "Bracelet", price: 3000, image: "/images/3.jpeg", category: "bracelet" },
  { id: 4, name: "Bracelet", price: 3000, image: "/images/4.jpeg", category: "bracelet" },
  { id: 5, name: "Bracelet", price: 3000, image: "/images/5.jpeg", category: "bracelet" },
  { id: 6, name: "Bracelet", price: 3000, image: "/images/6.jpeg", category: "bracelet" },
  { id: 7, name: "Bracelet", price: 3000, image: "/images/7.jpeg", category: "bracelet" },
  { id: 8, name: "Bracelet", price: 3000, image: "/images/8.jpeg", category: "bracelet" },
  { id: 9, name: "Necklace", price: 3000, image: "/images/n1.jpeg", category: "necklace" },
  { id: 10, name: "Necklace", price: 3000, image: "/images/n2.jpeg", category: "necklace" },
  { id: 11, name: "Necklace", price: 3000, image: "/images/n3.jpeg", category: "necklace" },
  { id: 12, name: "Necklace", price: 3000, image: "/images/n4.jpeg", category: "necklace" },
  { id: 13, name: "Wristwatch", price: 3000, image: "/images/w4.jpeg", category: "wristwatch" },
  { id: 14, name: "Wristwatch", price: 3000, image: "/images/w3.jpeg", category: "wristwatch" },
  { id: 15, name: "Wristwatch", price: 3000, image: "/images/w2.jpeg", category: "wristwatch" },
  { id: 16, name: "Wristwatch", price: 3000, image: "/images/w1.jpeg", category: "wristwatch" },
  { id: 17, name: "Bracelet", price: 3000, image: "/images/17.jpeg", category: "bracelet" },
  { id: 18, name: "Ring", price: 3000, image: "/images/r3.jpeg", category: "ring" },
  { id: 19, name: "Ring", price: 3000, image: "/images/r2.jpeg", category: "ring" },
  { id: 20, name: "Ring", price: 3000, image: "/images/r1.jpeg", category: "ring" },
];




export default function Products({ searchParams }) {
  const category = searchParams?.category;

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h2 className="text-2xl font-bold mb-6 capitalize">
        {category ? `${category}s` : "All Products"}
      </h2>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              price={p.price}
              image={p.image}
            />
          ))}
        </div>
      )}
    </div>
  );
}
