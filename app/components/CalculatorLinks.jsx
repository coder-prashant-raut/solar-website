"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calculator } from "lucide-react";

const calculators = [
  {
    name: "Solar Subsidy Calculator",
    description: "Estimate your government subsidy in seconds.",
    link: "#",
  },
  {
    name: "ROI Estimator",
    description: "Calculate your solar investment returns.",
    link: "#",
  },
  {
    name: "Unit Cost Calculator",
    description: "Know exact cost per unit of solar energy.",
    link: "#",
  },
  {
    name: "Panel Requirement Calculator",
    description: "Check how many panels you need for your setup.",
    link: "#",
  },
];

export default function CalculatorLinks() {
  return (
    <section id="calculators" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-8">
          Our Solar Calculators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {calculators.map((calc, index) => (
            <motion.div
              key={calc.name}
              className="bg-black/80 rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Calculator className="text-yellow-400 mb-4 w-12 h-12" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {calc.name}
              </h3>
              <p className="text-gray-300 text-sm">{calc.description}</p>
              <Link
                href={calc.link}
                className="mt-4 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors duration-200"
              >
                Use Now
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
