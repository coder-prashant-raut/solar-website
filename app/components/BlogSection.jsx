"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

const blogs = [
  {
    title: "Why Your Business Website Isn’t Converting",
    date: "18 Oct 2025",
    excerpt: "Discover the key reasons your website isn’t converting visitors into clients and how to fix them.",
    link: "#",
    thumbnail: "https://www.sungarner.com/blogs/assets/admin/uploads/1_MW_Solar_Power_Plant_Cost,_Features_Everything_You_Need_to_Know.png",
  },
  {
    title: "Top 5 Solar Subsidy Mistakes to Avoid",
    date: "15 Oct 2025",
    excerpt: "Learn the common mistakes in claiming solar subsidies and how to maximize your benefits.",
    link: "#",
    thumbnail: "https://www.sungarner.com/blogs/assets/admin/uploads/1_MW_Solar_Power_Plant_Cost,_Features_Everything_You_Need_to_Know.png",
  },
  {
    title: "How to Calculate ROI on Solar Installation",
    date: "10 Oct 2025",
    excerpt: "Step-by-step guide to calculating return on investment for your solar setup.",
    link: "#",
    thumbnail: "https://www.sungarner.com/blogs/assets/admin/uploads/1_MW_Solar_Power_Plant_Cost,_Features_Everything_You_Need_to_Know.png",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12">
          Insights & Solar News
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.title}
              className="bg-white rounded-2xl overflow-hidden flex flex-col justify-between shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 border border-blue-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              {/* Thumbnail */}
              <div className="relative w-full h-48">
                <img
                  src={blog.thumbnail}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow text-left">
                <h3 className="text-xl font-bold text-blue-900 mb-2">{blog.title}</h3>
                <p className="text-blue-700 text-sm mb-2">{blog.excerpt}</p>
                <p className="text-blue-500 text-xs mb-4">{blog.date}</p>

                <Link
                  href={blog.link}
                  className="mt-auto inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <Link
          href="/blog"
          className="mt-10 inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          View All Posts
        </Link>
      </div>
    </section>
  );
}
