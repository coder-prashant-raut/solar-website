"use client";

import SmoothScrollWrapper from "./SmoothScrollWrapper";
import Header from "./Header";
import Footer from "./Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Custom404() {
  return (
    <SmoothScrollWrapper>
      <main className="bg-white text-blue-900 min-h-screen flex flex-col">
        {/* Header */}
        <Header />

        {/* 404 Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-5 text-center relative overflow-hidden">
          {/* Animated Error Code */}
          <motion.h1
            className="text-8xl md:text-[12rem] font-extrabold text-blue-700 mb-6 select-none"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 12 }}
          >
            404
          </motion.h1>

          {/* Heading */}
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Oops! Page Not Found
          </motion.h2>

          {/* Subtext */}
          <motion.p
            className="text-blue-700 text-lg md:text-xl max-w-xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            The page you are looking for is under development or moved. Our team is working hard to bring everything live soon!
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-blue-700/30 transition-all duration-300"
            >
              Go Back Home
            </Link>
          </motion.div>

          {/* Decorative Floating Shapes */}
          <motion.div
            className="absolute w-64 h-64 bg-blue-200 rounded-full top-[-80px] left-[-80px] opacity-20 blur-3xl"
            animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
            transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
          />
          <motion.div
            className="absolute w-56 h-56 bg-blue-300 rounded-full bottom-[-60px] right-[-60px] opacity-20 blur-3xl"
            animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
            transition={{ duration: 14, repeat: Infinity, repeatType: "mirror" }}
          />
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </SmoothScrollWrapper>
  );
}
