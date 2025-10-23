"use client";
import Link from "next/link";
import { Linkedin, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-8">
        {/* About */}
        <div>
          <h3 className="text-yellow-400 font-bold text-xl mb-3">SolarConnect</h3>
          <p className="text-gray-400 max-w-sm">
            Empowering India with smarter solar solutions. Your one-stop hub for calculators, government updates, and solar insights.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "Calculators", "Updates", "Blog", "Contact"].map((link) => (
              <li key={link}>
                <Link href={`/${link.toLowerCase()}`} className="hover:text-yellow-400 transition-colors duration-200">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white font-semibold mb-3">Follow Us</h4>
          <div className="flex space-x-4">
            <Link href="https://www.linkedin.com/in/prashant-raut-fullstac/" target="_blank" className="hover:text-yellow-400">
              <Linkedin size={24} />
            </Link>
            <Link href="https://www.instagram.com/nexgen__coders/" target="_blank" className="hover:text-yellow-400">
              <Instagram size={24} />
            </Link>
            <Link href="https://x.com/prashant__raut" target="_blank" className="hover:text-yellow-400">
              <Twitter size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} SolarConnect. All rights reserved.
      </div>
    </footer>
  );
}
