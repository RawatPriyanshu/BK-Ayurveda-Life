"use client";

import { useState } from "react";
import { CircleUserRound, ShoppingCart, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md transition-shadow duration-300">
      {/* Main Header */}
      <div className="container relative flex justify-between items-center py-3">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0"
          aria-label="VanaVeda Ayurveda Home"
        >
          <Image
            src="/images/Logo-bk.png"
            alt="Website Logo"
            width={60}
            height={20}
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center gap-8 lg:gap-10">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="relative text-sm lg:text-base font-medium text-[#173D2C] transition-colors duration-300 hover:text-[#9A843A] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#9A843A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Account */}
          <Link
            href="/auth"
            aria-label="My Account"
            className="text-[#173D2C] transition-colors duration-300 hover:text-[#9A843A] hidden md:block"
          >
            <CircleUserRound size={22} strokeWidth={1.7} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="text-[#173D2C] transition-colors duration-300 hover:text-[#9A843A] hidden md:block"
          >
            <ShoppingCart size={22} strokeWidth={1.7} />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="md:hidden relative flex items-center justify-center w-9 h-9 text-[#173D2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A843A] rounded-lg"
          >
            {/* Animated Menu Icon */}
            <Menu
              size={25}
              strokeWidth={1.8}
              className={`absolute transition-all duration-300 ease-in-out ${
                isMenuOpen
                  ? "rotate-90 opacity-0 scale-75"
                  : "rotate-0 opacity-100 scale-100"
              }`}
            />

            {/* Animated Close Icon */}
            <X
              size={25}
              strokeWidth={1.8}
              className={`absolute transition-all duration-300 ease-in-out ${
                isMenuOpen
                  ? "rotate-0 opacity-100 scale-100"
                  : "-rotate-90 opacity-0 scale-75"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`grid md:hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E5E0D2] bg-[#FAF8EF]"
          >
            <ul className="container flex flex-col py-2">
              {navigation.map((item, index) => (
                <li
                  key={item.name}
                  className="border-b border-[#E5E0D2] last:border-0"
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`block py-4 text-sm font-medium text-[#173D2C] transition-all duration-200 hover:pl-2 hover:text-[#9A843A] ${
                      isMenuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }`}
                    style={{
                      transitionDelay: isMenuOpen ? `${index * 60}ms` : "0ms",
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Account and Cart Links */}
            <div className="container flex items-center gap-6 py-4 border-t border-[#E5E0D2]">
              <Link
                href="/auth"
                onClick={closeMenu}
                className="flex items-center gap-2 text-sm text-[#173D2C] hover:text-[#9A843A] transition-colors"
              >
                <CircleUserRound size={18} />
                My Account
              </Link>

              <Link
                href="/cart"
                onClick={closeMenu}
                className="flex items-center gap-2 text-sm text-[#173D2C] hover:text-[#9A843A] transition-colors"
              >
                <ShoppingCart size={18} />
                My Cart
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
