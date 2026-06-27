/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Utensils, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Reservation", href: "#reservation" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection based on section visibility
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.clientHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.substring(1));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo and Brand */}
        <a
          id="nav-logo"
          href="#home"
          onClick={(e) => handleSmoothScroll(e, "#home")}
          className="flex items-center space-x-2.5 group"
        >
          <div className="p-2 bg-gradient-to-tr from-amber-500 to-yellow-600 rounded-xl text-white shadow-md transform group-hover:rotate-6 transition-transform duration-300">
            <Utensils className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif text-xl tracking-wider font-semibold text-gray-900">
              SAVOR
            </span>
            <span className="text-amber-600 text-xs tracking-[0.25em] font-mono block">
              BISTRO
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-10">
          <ul className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  id={`nav-link-${link.name.toLowerCase()}`}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`text-sm tracking-wide font-medium transition-all duration-200 relative py-1 hover:text-amber-500 ${
                    activeSection === link.href.substring(1)
                      ? "text-amber-600 font-semibold"
                      : "text-gray-800"
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            id="nav-cta-btn"
            href="#reservation"
            onClick={(e) => handleSmoothScroll(e, "#reservation")}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest text-white bg-gray-900 border border-gray-900 shadow hover:bg-transparent hover:text-gray-900 transition-all duration-300"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Table</span>
          </a>
        </nav>

        {/* Hamburger Menu Trigger */}
        <button
          id="nav-hamburger-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-800 hover:text-amber-500 transition-colors focus:outline-none"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl py-6 px-8 z-40 lg:hidden"
          >
            <ul className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`mobile-nav-link-${link.name.toLowerCase()}`}
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={`block py-1 text-base font-medium border-l-4 pl-3 ${
                      activeSection === link.href.substring(1)
                        ? "text-amber-600 border-amber-500 bg-amber-50/40"
                        : "text-gray-700 border-transparent hover:text-amber-500 hover:border-amber-200"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  id="mobile-nav-cta"
                  href="#reservation"
                  onClick={(e) => handleSmoothScroll(e, "#reservation")}
                  className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-medium shadow hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Reserve a Table</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
