"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Phone, ChevronUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function WhatsappFloatingButton() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const phoneNumbers = [
    {
      number: "+91 7889671074",
      label: "Click to contact",
      primary: true,
    },
    {
      number: "+91 9906590071",
      label: "Click to contact",
      primary: false,
    },
    {
      number: "+91 9419017756",
      label: "Click to contact",
      primary: false,
    },
  ];

  return (
    <div className="fixed bottom-6 right-4 lg:right-6 z-50" ref={dropdownRef}>
      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute bottom-16 right-0 mb-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-2 duration-300">
          {/* Dropdown Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-full">
                <FaWhatsapp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Contact via WhatsApp</h3>
                <p className="text-green-100 text-sm">
                  Choose a number to chat
                </p>
              </div>
            </div>
          </div>

          {/* Phone Numbers List */}
          <div className="p-2">
            {phoneNumbers.map((contact, index) => (
              <Link
                key={index}
                href={`https://wa.me/${contact.number.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDropdown}
                className="group block"
              >
                <div className="flex items-center p-3 hover:bg-green-50 rounded-xl transition-all duration-200 cursor-pointer">
                  <div className="flex-shrink-0">
                    <div
                      className={`p-2 rounded-full ${
                        contact.primary ? "bg-green-500" : "bg-gray-400"
                      } group-hover:bg-green-500 transition-colors`}
                    >
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <div className="ml-3 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 group-hover:text-green-700">
                        {contact.number}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 group-hover:text-green-600">
                      {contact.label}
                    </p>
                  </div>

                  <div className="flex-shrink-0 ml-3">
                    <FaWhatsapp className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <button
        onClick={toggleDropdown}
        className="group relative rounded-full bg-gradient-to-r from-green-500 to-green-600 p-3 lg:p-4 shadow-xl hover:shadow-2xl cursor-pointer hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-400/50"
        aria-label="Open WhatsApp contact options"
      >
        {/* Pulse animation ring */}
        <div className="absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping"></div>

        {/* Icon container */}
        <div className="relative z-10 flex items-center justify-center">
          {isDropdownOpen ? (
            <ChevronUp className="w-6 lg:w-7 h-6 lg:h-7 text-white transition-transform duration-200" />
          ) : (
            <FaWhatsapp className="w-6 lg:w-7 h-6 lg:h-7 text-white" />
          )}
        </div>
      </button>
    </div>
  );
}
