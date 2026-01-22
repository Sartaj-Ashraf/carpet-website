"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Home,
  GalleryHorizontal,
  Info,
  Phone,
  ArrowRight,
  Instagram,
} from "lucide-react";
import { FaMapLocationDot } from "react-icons/fa6";

import { main_logo_transparent } from "@/assets";
import Link from "next/link";
import { contactOptions } from "@/utils/contants";
import Image from "next/image";

const WHATSAPP_NUMBER_LINK = "+917889662700";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/gallery", icon: GalleryHorizontal, label: "Gallery" },
    { href: "/about", icon: Info, label: "About" },
    { href: "/contact", icon: Phone, label: "Contact" },
    {
      href: "https://maps.app.goo.gl/iwzebdSSwoJZ8QWY7?g_st=aw",
      icon: FaMapLocationDot,
      label: "Locate us",
      external: true, // optional flag
    },
  ];

  return (
    <>
      {/* Main Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            {!isOpen ? (
              <a href="/" className="flex items-center">
                <Image
                  src={main_logo_transparent}
                  alt="Aijaz Furnishers"
                  width={88}
                  height={44}
                  priority
                  className="drop-shadow-[1px_1px_6px_gray] w-16 md:w-22"
                />
              </a>
            ) : (
              <a href="/" className="flex items-center"></a>
            )}

            {/* Desktop Navigation - Hidden on Mobile */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : "_self"}
                  className="flex items-center gap-2 text-md font-medium text-gray-700 hover:text-primary transition-all duration-300 hover:scale-105"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              {/* WhatsApp Button */}
              <div className="border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                <Link
                  href={contactOptions.instagram_link}
                  aria-label="Instagram"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  <Instagram className="h-6 w-6" />
                </Link>
              </div>

              <div className="md:hidden border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                <Link
                  href="https://maps.app.goo.gl/iwzebdSSwoJZ8QWY7?g_st=aw"
                  aria-label="location"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  <FaMapLocationDot className="h-6 w-6" />
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all duration-300"
                aria-label="Menu button"
              >
                <Menu className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-out md:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center">
                <Image
                  src={main_logo_transparent}
                  alt="Aijaz Furnishers"
                  width={88}
                  height={44}
                  priority
                  className="drop-shadow-[1px_1px_6px_gray] w-16 md:w-22"
                />
              </div>
              <span className="font-semibold text-gray-900">Menu</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all duration-300"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : "_self"}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center gap-4 p-4 rounded-2xl hover:shadow-md transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-white flex items-center justify-center transition-all duration-300 group-hover:shadow-md">
                    <item.icon className="w-5 h-5 text-gray-600 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-gray-900 group-hover:text-primary transition-colors duration-300">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary transform group-hover:translate-x-1 transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from going under fixed nav */}
      <div className="h-20" />
    </>
  );
}
