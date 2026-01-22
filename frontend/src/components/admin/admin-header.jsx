"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { customIsUserLoggedIn, customLogout } from "@/services/authservices";
import { main_logo_transparent } from "@/assets";

import {
  Users,
  LogOut,
  User,
  Menu,
  X,
  ChartNoAxesGantt,
} from "lucide-react";
import { RiCoupon5Line } from "react-icons/ri";
import toast from "react-hot-toast";

export function AdminHeader() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navItems = [
    {
      name: "Contact Queries",
      href: "/admin",
      icon: <Users size={18} />,
    },
    {
      name: "Category",
      href: "/admin/category",
      icon: <ChartNoAxesGantt size={18} />,
    },
    {
      name: "Gallery",
      href: "/admin/gallery",
      icon: <RiCoupon5Line size={18} />,
    },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = async () => {
    const { data, error } = await customLogout();
    if (data) {
      toast({
        title: "Success",
        description: "Logged out successfully!",
      });
      router.push("/auth/login");
    }
    if (error) {
      toast({
        title: "Error",
        description: error.response.data.message,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const checkLogin = async () => {
      const { data, error } = await customIsUserLoggedIn();
      if (data) {
        toast({
          title: "Success",
          description: "Logged in successfully!",
        });
      }
      if (error) {
        toast({
          title: "Error",
          description: error.response.data.message,
          variant: "destructive",
        });
        router.push("/auth/login");
      }
    };
    checkLogin();
  }, []);

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/admin" className="flex items-center">
            <Image
              src={main_logo_transparent.src}
              alt="Logo"
              width={80}
              height={80}
            />
          </Link>

          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={toggleMenu}
        >
          <div
            className={`fixed left-0 top-0 bottom-0 w-64 bg-white transform transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full bg-white">
              {/* Logo in Drawer */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <Link href="/admin" onClick={toggleMenu}>
                  <Image
                    src={main_logo_transparent.src}
                    alt="Logo"
                    width={80}
                    height={80}
                  />
                </Link>
                <button
                  onClick={toggleMenu}
                  className="p-2 rounded-md hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={toggleMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* User Profile Section */}
              <div className="border-t border-gray-200 p-4">
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <User size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        Ajaz furnishers
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        Example@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3">
                  <Link
                    href="/auth/change-password"
                    className="cursor-pointer hover:text-primary"
                  >
                    Change password
                  </Link>
                  <button
                    disabled={isLoggingOut}
                    onClick={() => handleLogout()}
                    className="w-full py-3 cursor-pointer flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                  </button>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <header className="hidden lg:flex bg-white z-30 h-full w-[200px] border-r border-gray-200">
        <div className="w-full">
          <div className="flex flex-col items-center justify-between h-full py-12">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/admin" className="flex items-center gap-2">
                <Image
                  src={main_logo_transparent.src}
                  alt="Logo"
                  width={120}
                  height={120}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="flex flex-col space-y-2 pt-12 w-full px-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-primary flex items-center gap-2 transition-colors"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Profile Section */}
            <div className="w-full px-3">
              <div className="bg-white rounded-lg border border-gray-200 transition-colors overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <User size={16} />
                    </div>
                    <div>
                      <span className="text-sm text-gray-900 font-medium truncate">
                        Ajaz furnishers
                      </span>
                      <p className="text-xs text-gray-500 truncate">
                        mirsoninternational@rediffmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <Link
                    href="/auth/change-password"
                    className="cursor-pointer hover:text-primary"
                  >
                    Change password
                  </Link>
                  <button
                    disabled={isLoggingOut}
                    onClick={() => handleLogout()}
                    className="w-full py-3 cursor-pointer flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
