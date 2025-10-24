"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Sun, Star, CloudLightning } from "lucide-react";

export default function FreeConsultation() {
  return (
    <section className="relative w-full min-h-screen py-24 bg-gradient-to-br from-blue-50 to-blue-200 overflow-hidden">
      {/* Floating Background Blobs */}
      <motion.div
        className="absolute w-72 h-72 bg-blue-300 rounded-full top-[-80px] left-[-80px] opacity-30 blur-3xl"
        animate={{ x: [0, 100, 0], y: [0, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute w-60 h-60 bg-yellow-300 rounded-full bottom-[-60px] right-[-60px] opacity-30 blur-3xl"
        animate={{ x: [0, -80, 0], y: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-purple-200 rounded-full top-1/3 right-[-120px] opacity-20 blur-2xl"
        animate={{ x: [0, -70, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, repeatType: "mirror" }}
      />

      <div className="max-w-7xl mx-auto px-5 flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left Content */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 leading-tight">
            Book Your Free Consultation
          </h2>
          <p className="text-blue-700 text-lg md:text-xl mb-6 max-w-lg">
            Get expert advice on solar solutions, cost optimization, and personalized guidance—absolutely free! Let our team help you make the right choice.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/consultation"
              className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-blue-700/30 transition-all duration-300 relative overflow-hidden"
            >
              Book Now
              {/* Ripple effect */}
              <span className="absolute w-0 h-0 bg-white/20 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 pointer-events-none group-hover:w-64 group-hover:h-64"></span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          className="flex-1 flex justify-center relative"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="relative w-96 h-96 bg-blue-100 rounded-3xl shadow-2xl flex items-center justify-center">
            {/* Main Contact SVG */}
            <Image
              src="/contactus.svg"
              alt="Contact Us"
              width={160}
              height={160}
              className="animate-bounce"
            />
            {/* Floating Icons */}
            <motion.div
              className="absolute top-5 left-10 text-yellow-400"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Star size={30} />
            </motion.div>
            <motion.div
              className="absolute bottom-10 right-14 text-yellow-500"
              animate={{ x: [0, 20, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <CloudLightning size={35} />
            </motion.div>
            <motion.div
              className="absolute top-14 right-10 text-purple-400"
              animate={{ y: [0, 25, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <MessageCircle size={40} />
            </motion.div>
            <motion.div
              className="absolute bottom-14 left-16 text-yellow-300"
              animate={{ x: [0, -25, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <Sun size={30} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
