"use client";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const updates = [
  {
    title: "MNRE Circular – September 2025",
    date: "20 Oct 2025",
    link: "#",
  },
  {
    title: "Solar Policy Update – Maharashtra",
    date: "15 Oct 2025",
    link: "#",
  },
  {
    title: "Subsidy Guidelines – 2025",
    date: "10 Oct 2025",
    link: "#",
  },
  {
    title: "Statewise Solar Incentives",
    date: "05 Oct 2025",
    link: "#",
  },
];

export default function UpdatesSection() {
  return (
    <section id="updates" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-12">
          Latest Government Notifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {updates.map((update, index) => (
            <motion.div
              key={update.title}
              className="bg-gray-900 rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <FileText className="text-yellow-400 mb-4 w-12 h-12" />
              <h3 className="text-lg font-semibold text-white mb-2">
                {update.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">{update.date}</p>
              <a
                href={update.link}
                target="_blank"
                className="mt-auto px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors duration-200"
              >
                View / Download
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
