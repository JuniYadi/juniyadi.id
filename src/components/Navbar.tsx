"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ToggleDark from "./ToggleDark";
import { landingSans } from "@/lib/fonts";

const Navbar = () => {
  const [isMenuOpen, _setIsMenuOpen] = useState(false);
  const resumeLink = "/resume/Resume-JuniYadi.pdf";
  const contactLink = "mailto:me@juniyadi.id?subject=Role%20opportunity";

  const pathname = usePathname();
  const isDarkPage =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/blog" ||
    pathname === "/projects" ||
    pathname.startsWith("/blog/");

  const toggleMenu = () => {
    _setIsMenuOpen(!isMenuOpen);
  };

  // The home, about, blog and projects pages are dark only and keep just the links a recruiter needs.
  if (isDarkPage) {
    const item = "inline-flex min-h-[44px] items-center text-sm underline underline-offset-4 sm:text-[15px]";
    return (
      <nav className={`${landingSans.className} sticky top-0 z-50 border-b border-[#7fd6ff]/15 bg-[#080c24] text-[#f5f7ff] print:hidden`}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-[18px] py-1.5 lg:px-14">
          <Link href="/" className="whitespace-nowrap text-[15px] font-bold sm:text-[17px]">
            juniyadi.id
          </Link>
          <div className="flex items-center gap-4 sm:gap-7">
            <Link href="/blog" className={item}>
              Blog
            </Link>
            <Link href="/about" className={item}>
              About
            </Link>
            <a href={contactLink} className="inline-flex min-h-[44px] items-center">
              <span className="whitespace-nowrap rounded-full border-[1.5px] border-[#7fd6ff] px-3 py-1.5 text-[13px] font-bold text-[#7fd6ff] sm:px-4 sm:text-sm">
                Hire me
              </span>
            </a>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-theme print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="font-bold text-xl text-black dark:text-white"
            >
              JuniYadi
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex space-x-4">
              <Link
                href="/"
                className="px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                About
              </Link>
              <Link
                href="/blog"
                className="px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                Blog
              </Link>
              <Link
                href="/projects"
                className="px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                Projects
              </Link>
            </div>
          </div>

          {/* Action buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Dark mode toggle */}
            <ToggleDark />
            <Link
              href={resumeLink}
              className="px-4 py-2 border border-stone-400 text-stone-800 dark:text-stone-100 dark:border-stone-500 rounded-md hover:bg-stone-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-900 transition-colors"
            >
              Get Resume
            </Link>
            <Link
              href={contactLink}
              className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-400 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Dark mode toggle for mobile */}
            <ToggleDark />
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Blog
            </Link>
            <Link
              href="/projects"
              className="block px-3 py-2 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Projects
            </Link>
          </div>
          <div className="px-2 pt-2 pb-3 space-y-2">
            <Link
              href={resumeLink}
              className="block px-4 py-2 text-center border border-stone-400 text-stone-800 dark:text-stone-100 dark:border-stone-500 rounded-md hover:bg-stone-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-900 transition-colors"
            >
              Get Resume
            </Link>
            <Link
              href={contactLink}
              className="block px-4 py-2 text-center bg-stone-900 text-white rounded-md hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-400 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
