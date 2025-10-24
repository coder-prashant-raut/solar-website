"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calculator, MessageCircle } from "lucide-react";

export default function CalculatorCTASection() {
  return (
    <section
      id="calculators"
      className="relative py-24 bg-gradient-to-b from-white to-blue-50 overflow-hidden"
    >
      {/* Floating Gradient Blurs */}
      <motion.div
        className="absolute w-[300px] h-[300px] bg-blue-200/40 rounded-full blur-3xl top-[-100px] left-[-100px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute w-[250px] h-[250px] bg-blue-400/30 rounded-full blur-3xl bottom-[-80px] right-[-80px]"
        animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* Main Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-5 leading-tight"
        >
          Smarter Solar Calculations, Simplified for You
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-blue-700 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Access powerful solar calculators to estimate your panel needs, ROI, and government subsidies — 
          or talk directly with our solar expert for personalized guidance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          {/* Calculator Button */}
          <Link
            href="/calculators"
            className="group px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-xl 
              flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/30 
              hover:bg-blue-700 transition-all duration-300"
          >
            <Calculator className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            Explore Calculators
          </Link>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20discuss%20solar%20installation%20and%20calculations."
            target="_blank"
            rel="noopener noreferrer"
            className="group px-7 py-3.5 border-2 border-blue-600 text-blue-700 font-semibold rounded-xl 
              flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white 
              hover:shadow-blue-500/20 transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Chat with Expert
          </a>
        </motion.div>
      </div>
    </section>
  );
}
