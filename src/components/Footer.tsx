"use client";

import { Github, Twitter, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-xl font-bold text-blue-600"
        >
          Krea UI
        </Link>

        {/* Links */}
        <div className="flex gap-6 text-gray-600 text-sm">
          <Link href="#tools" className="hover:text-blue-600 transition">
            Tools
          </Link>
          <Link href="#about" className="hover:text-blue-600 transition">
            About
          </Link>
          <Link href="#contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Github size={20} />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Twitter size={20} />
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t border-gray-200 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Krea UI. All rights reserved.
      </div>
    </footer>
  );
}
