"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FileText } from "lucide-react";

const blogs = [
  {
    title: "Why Your Business Website Isn’t Converting",
    date: "18 Oct 2025",
    excerpt: "Discover the key reasons your website isn’t converting visitors into clients and how to fix them.",
    link: "#",
  },
  {
    title: "Top 5 Solar Subsidy Mistakes to Avoid",
    date: "15 Oct 2025",
    excerpt: "Learn the common mistakes in claiming solar subsidies and how to maximize your benefits.",
    link: "#",
  },
  {
    title: "How to Calculate ROI on Solar Installation",
    date: "10 Oct 2025",
    excerpt: "Step-by-step guide to calculating return on investment for your solar setup.",
    link: "#",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-12">
          Insights & Solar News
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.title}
              className="bg-black/80 rounded-xl p-6 flex flex-col justify-between hover:shadow-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <FileText className="text-yellow-400 mb-4 w-12 h-12" />
              <h3 className="text-xl font-semibold text-white mb-2">{blog.title}</h3>
              <p className="text-gray-300 text-sm mb-4">{blog.excerpt}</p>
              <p className="text-gray-400 text-xs mb-4">{blog.date}</p>
              <Link
                href={blog.link}
                className="mt-auto px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors duration-200"
              >
                Read More →
              </Link>
            </motion.div>
          ))}
        </div>
        <Link
          href="/blog"
          className="mt-10 inline-block px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition-colors duration-200"
        >
          View All Posts
        </Link>
      </div>
    </section>
  );
}
