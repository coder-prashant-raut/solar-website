"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram, Facebook, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 transition-all duration-300 text-white/85 ${
  scrolled
    ? "backdrop-blur-md bg-white/90 w-[calc(100%-1rem)] mx-2 rounded-2xl shadow-lg"
    : "w-full bg-transparent"
}`}

    >
      {/* 🔹 Top Info Bar (Now visible on all screens) */}
      <div className="flex justify-between items-center px-4 md:px-8 py-2.5 text-[16px] tracking-wide border-b border-white/10 bg-gradient-to-r from-blue-800 to-blue-600 text-white">
        {/* Contact */}
        <a
          href="tel:+919876543210"
          className="flex items-center gap-1.5 hover:text-blue-100 transition text-sm"
        >
          <Phone size={15} strokeWidth={1.7} />
          <span className=" sm:inline">+91 98765 43210</span>
        </a>

        {/* Social Icons */}
        <div className="flex gap-3 sm:gap-4 items-center">
          {[
            { Icon: Facebook, link: "https://facebook.com" },
            { Icon: Instagram, link: "https://instagram.com" },
            { Icon: Linkedin, link: "https://linkedin.com" },
          ].map(({ Icon, link }, i) => (
            <a
              key={i}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="opacity-90 hover:opacity-100 hover:scale-110 transition-transform"
            >
              <Icon size={16} strokeWidth={1.6} />
            </a>
          ))}
        </div>
      </div>

      {/* 🔸 Main Navigation */}
      <motion.nav
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-10 py-3 "
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-bold tracking-tight text-blue-700 flex items-center gap-1"
        >
          <span className="font-extrabold text-blue-700">Solar</span>
          <span className="text-gray-900">Edge</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-[15px] font-bold">
          {["Home", "Calculators", "Updates", "Blog", "Contact"].map((item) => (
<Link
  key={item}
  href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
  className={`relative group transition ${
    scrolled
      ? "text-gray-700 hover:text-blue-700"
      : "text-white hover:text-blue-300"
  }`}
>
  {item}
  <span className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ${scrolled ? "" : "bg-blue-300"}`} />
</Link>

          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </motion.nav>

      {/* 🔸 Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-gradient-to-b from-blue-50 to-white border-t border-blue-100 shadow-lg"
          >
            <div className="flex flex-col items-center py-5 space-y-3 font-medium text-blue-900">
              {["Home", "Calculators", "Updates", "Blog", "Contact"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-blue-700 transition"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
