import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#133822] text-[#FFFFFF]">
      <div className="container mx-auto px-5 py-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <Link href="/">
              <Image
                src="/images/footer-logo.png"
                alt="BK Ayurveda Life Logo"
                width={60}
                height={60}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold text-base mb-3">Quick Links</h4>

            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm text-[#E5D9BC]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>

              <li className="text-[#B89B50]">|</li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>

              <li className="text-[#B89B50]">|</li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          {/* Contact */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-base mb-2">Contact Us</h4>

            <a
              href="https://www.instagram.com/bk_ayurveda_life_hair_oil/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#E5D9BC] hover:text-white transition-colors"
            >
              @bk_ayurveda_life_hair_oil
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#B89B50]/40 my-6" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 text-center text-xs text-[#D8C9A2]">
          <p>© 2024 BK Ayurveda Life. All Rights Reserved.</p>

          <span className="hidden md:block">|</span>

          <div className="flex gap-3">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            <span>|</span>

            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
