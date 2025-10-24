"use client";
import Link from "next/link";
import { Linkedin, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-50 text-blue-900 py-16 ">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-12">
        {/* About */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-3 text-blue-700">SolarConnect</h3>
          <p className="text-blue-600 max-w-sm">
            Empowering India with smarter solar solutions. Your one-stop hub for calculators, government updates, and solar insights.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1">
          <h4 className="text-blue-800 font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "Calculators", "Updates", "Blog", "Contact"].map((link) => (
              <li key={link}>
                <Link
                  href={`/${link.toLowerCase()}`}
                  className="hover:text-blue-600 transition-colors duration-200 font-medium"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div className="flex-1">
          <h4 className="text-blue-800 font-semibold mb-3">Follow Us</h4>
          <div className="flex space-x-4">
            <Link href="https://www.linkedin.com/in/prashant-raut-fullstac/" target="_blank" className="hover:text-blue-600 transition-colors duration-200">
              <Linkedin size={24} />
            </Link>
            <Link href="https://www.instagram.com/nexgen__coders/" target="_blank" className="hover:text-blue-600 transition-colors duration-200">
              <Instagram size={24} />
            </Link>
            <Link href="https://x.com/prashant__raut" target="_blank" className="hover:text-blue-600 transition-colors duration-200">
              <Twitter size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-blue-200 pt-6 text-center text-blue-500 text-sm">
        &copy; {new Date().getFullYear()} SolarConnect. All rights reserved.
      </div>
    </footer>
  );
}
