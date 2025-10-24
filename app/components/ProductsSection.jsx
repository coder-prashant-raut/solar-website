"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Temporary featured products data
const featuredProducts = [
  {
    name: "Solar Panel X100",
    price: "₹45,000",
    description: "High efficiency solar panel for residential and commercial use.",
        image: "https://plus.unsplash.com/premium_photo-1682148183600-37cd45353dd0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172",
  },
  {
    name: "Solar Inverter Pro",
    price: "₹25,000",
    description: "Advanced inverter with smart monitoring and long-lasting performance.",
    image: "https://plus.unsplash.com/premium_photo-1682148183600-37cd45353dd0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172",
  },
  {
    name: "Battery Storage 5000",
    price: "₹60,000",
    description: "Reliable energy storage solution for uninterrupted power supply.",
        image: "https://plus.unsplash.com/premium_photo-1682148183600-37cd45353dd0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172",

  },
];

export default function FeaturedProductsSection() {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-blue-900 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Featured Products
        </motion.h2>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              className="bg-blue-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              {/* Product Image */}
              <div className="relative w-full h-56">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-blue-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-blue-700 font-medium mb-2">{product.price}</p>
                <p className="text-blue-800 text-sm flex-1">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Products Button */}
        <Link
          href="/products"
          className="inline-block mt-6 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
