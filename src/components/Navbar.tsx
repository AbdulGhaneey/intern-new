"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#tools", label: "Tools" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
  <nav className="fixed top-0 left-0 w-full z-50 bg-background/70 dark:bg-background/70 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-blue-600 hover:opacity-80 transition"
        >
          Krea <span className="text-foreground dark:text-gray-100">UI</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-foreground dark:text-gray-200 hover:text-blue-600 transition group font-medium"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
            </Link>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            aria-label="Toggle theme"
          >
            {mounted ? (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />) : null}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground dark:text-gray-200 hover:text-blue-600 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
  <div className="md:hidden flex flex-col gap-4 px-6 py-4 bg-background dark:bg-background border-t border-gray-200 dark:border-gray-700 shadow-md animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-foreground dark:text-gray-200 hover:text-blue-600 transition font-medium"
            >
              {link.label}
            </Link>
          ))}

          {/* Theme Toggle in Mobile */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="mt-2 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition flex items-center gap-2"
          >
            {mounted ? (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />) : null}
            <span>{mounted ? (theme === "dark" ? "Light Mode" : "Dark Mode") : ""}</span>
          </button>
        </div>
      )}
    </nav>
  );
}
