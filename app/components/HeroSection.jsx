"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden flex items-center justify-center">
      {/* Animated background shapes */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-yellow-400 rounded-full opacity-20 top-[-50px] left-[-50px] blur-3xl animate-blob"
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] bg-lime-400 rounded-full opacity-20 bottom-[-50px] right-[-50px] blur-3xl animate-blob animation-delay-2000"
        animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 md:px-0 max-w-3xl">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-yellow-400 mb-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Empowering India with Smarter Solar Solutions
        </motion.h1>
        <motion.p
          className="text-gray-300 text-lg md:text-xl mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Your one-stop hub for calculators, government updates, and clean energy insights.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col md:flex-row gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <Link
            href="#calculators"
            className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition-colors duration-200"
          >
            Try Solar Calculator
          </Link>
          <Link
            href="#updates"
            className="px-6 py-3 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-200"
          >
            Latest Notifications
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
