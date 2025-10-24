"use client";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const updates = [
  {
    title: "MNRE Circular – September 2025",
    date: "20 Oct 2025",
    link: "https://mnre.gov.in/pdf/mnre-circular-sept-2025.pdf",
  },
  {
    title: "Solar Policy Update – Maharashtra",
    date: "15 Oct 2025",
    link: "https://mahaurja.com/solar-policy-update",
  },
  {
    title: "Subsidy Guidelines – 2025",
    date: "10 Oct 2025",
    link: "https://mnre.gov.in/subsidy-guidelines-2025.pdf",
  },
  {
    title: "Statewise Solar Incentives",
    date: "05 Oct 2025",
    link: "https://mnre.gov.in/statewise-incentives",
  },
];

export default function UpdatesSection() {
  return (
    <section id="updates" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-5 text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-blue-900 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Latest Government Notifications
        </motion.h2>

        <motion.p
          className="text-blue-700 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Stay updated with the latest solar energy circulars, subsidy guidelines, and official MNRE announcements directly from trusted sources.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {updates.map((update, index) => (
            <motion.div
              key={update.title}
              className="bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-blue-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <FileText className="text-blue-500 mb-4 w-12 h-12" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                {update.title}
              </h3>
              <p className="text-blue-700 text-sm mb-4">{update.date}</p>

              <a
                href={update.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
              >
                View / Download
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
