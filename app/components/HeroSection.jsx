"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image:
      "https://plus.unsplash.com/premium_photo-1679917152411-353fd633e218?auto=format&fit=crop&q=80&w=1332",
    title: "Empowering India with Smarter Solar Solutions",
    text: "Harness the power of the sun with trusted insights, real-time calculators, and authentic government updates.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=1074",
    title: "Switch to Solar, Save the Planet",
    text: "Join India's solar movement — reduce bills, save energy, and create a cleaner future today.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=2072",
    title: "Your Solar Journey Starts Here",
    text: "Get transparent tools, accurate calculators, and expert-backed updates all in one trusted platform.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden text-white">
      {/* Background Slides */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={slides[current].image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[current].image}
              alt={slides[current].title}
              fill
              priority
              className="object-cover object-center"
            />
            {/* Subtle gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Text + Buttons */}
      <div className="relative z-10 bg-white/5 flex flex-col items-center justify-center h-full px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={slides[current].title}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 max-w-4xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
          >
            {slides[current].title}
          </motion.h1>

          <motion.p
            key={slides[current].text}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="text-lg md:text-xl text-blue-100 font-light mb-8 max-w-2xl"
          >
            {slides[current].text}
          </motion.p>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="#calculators"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-700/30"
          >
            Calculate Your Need
          </Link>
          <Link
            href="#updates"
            className="px-6 py-3 border border-blue-400 text-blue-100 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            Latest Notifications
          </Link>
        </motion.div>
      </div>

      {/* Floating Glow Animations */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-blue-500/20 rounded-full top-[-100px] left-[-100px] blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] bg-blue-300/20 rounded-full bottom-[-80px] right-[-80px] blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
      />
    </section>
  );
}
