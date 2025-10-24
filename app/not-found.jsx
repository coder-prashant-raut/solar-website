"use client";

import SmoothScrollWrapper from "./components/SmoothScrollWrapper";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sun, Zap, Star, Cloud, Moon, Heart, Planet, Spark } from "lucide-react";

export default function Custom404() {
  return (
    <SmoothScrollWrapper>
      <main className="w-full min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-b from-blue-200 to-blue-100 text-blue-900">
        {/* Header */}
        <Header/>

        {/* Main Content */}
        <div className="flex-1 my-24 flex flex-col items-center justify-center px-5 text-center relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold text-blue-700 mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 12, duration: 1 }}
          >
            Work in Progress
          </motion.h1>

          <motion.p
            className="text-blue-800 text-lg md:text-2xl max-w-xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            This page is being built and will be live very soon. Enjoy the demo version!
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-blue-700/40 transition-all duration-300"
            >
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            className="mt-4 px-4 py-2 bg-yellow-400 text-black font-bold rounded-full inline-block text-sm animate-pulse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          >
            Demo Version
          </motion.div>
        </div>

        {/* Floating Icons & Shapes */}
        {[
          { icon: <Sun size={260} />, top: "5%", left: "10%", duration: 12 },
          { icon: <Zap size={46} />, top: "60%", right: "15%", duration: 10 },
          { icon: <Star size={48} />, top: "40%", left: "25%", duration: 14 },
          { icon: <Cloud size={150} />, bottom: "20%", left: "15%", duration: 16 },
          { icon: <Moon size={124} />, top: "25%", right: "30%", duration: 18 },
          { icon: <Heart size={54} />, bottom: "10%", right: "25%", duration: 12 },
          { icon: <Star size={86} />, top: "30%", right: "20%", duration: 16 },


        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute text-white  opacity-50"
            style={{ top: item.top, left: item.left, bottom: item.bottom, right: item.right }}
            animate={{ x: [0, 20, 0], y: [0, 15, 0], rotate: [0, 15, -15, 0] }}
            transition={{ duration: item.duration, repeat: Infinity, repeatType: "mirror" }}
          >
            {item.icon}
          </motion.div>
        ))}

        {/* Footer */}
        <Footer />
      </main>
    </SmoothScrollWrapper>
  );
}
