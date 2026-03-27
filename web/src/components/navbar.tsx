"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 py-6 px-6 md:px-12">
        <div className="flex justify-between items-center">
          <Link href="/" className="z-50 relative">
            <svg
              className="neat-logo text-primary"
              viewBox="0 0 300 300"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M165.6,0l-15.6,15.6l-15.6-15.6L118.8,31.2L103.2,15.6L87.6,31.2L72,15.6L56.4,31.2L40.8,15.6L25.2,31.2L9.6,15.6L0,25.2 l15.6,15.6L0,56.4l15.6,15.6L0,87.6l15.6,15.6L0,118.8l15.6,15.6L0,150l15.6,15.6L0,181.2l15.6,15.6L0,212.4L15.6,228L0,243.6 L15.6,259.2L0,274.8L15.6,290.4L0,306l9.6,9.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6 l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l15.6-15.6l15.6,15.6l9.6-9.6l-15.6-15.6l15.6-15.6l-15.6-15.6 l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6l-15.6-15.6l15.6-15.6 l-15.6-15.6l15.6-15.6L300,25.2l-9.6-9.6l-15.6,15.6l-15.6-15.6l-15.6,15.6l-15.6-15.6l-15.6,15.6l-15.6-15.6l-15.6,15.6L165.6,0z M72,72h156v156H72V72z" />
            </svg>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="btn-neat rounded-full border border-primary px-4 py-2 text-sm font-medium hidden md:flex"
            >
              START A PROJECT
            </Link>
            <button
              onClick={toggleMenu}
              className="btn-neat-filled rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium"
            >
              {isMenuOpen ? (
                <span className="flex items-center">
                  <X className="h-4 w-4 mr-2" />
                  CLOSE
                </span>
              ) : (
                <span className="flex items-center">
                  <Menu className="h-4 w-4 mr-2" />
                  MENU
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="menu-open animate-fade-in">
          <div className="container-neat flex flex-col items-center space-y-8 py-20">
            <nav className="text-center">
              <ul className="space-y-6 text-4xl md:text-5xl font-bold">
                <li>
                  <Link
                    href="/work-grid"
                    className="hover:opacity-70 transition-opacity"
                    onClick={toggleMenu}
                  >
                    work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:opacity-70 transition-opacity"
                    onClick={toggleMenu}
                  >
                    services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/studio"
                    className="hover:opacity-70 transition-opacity"
                    onClick={toggleMenu}
                  >
                    studio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="hover:opacity-70 transition-opacity"
                    onClick={toggleMenu}
                  >
                    contact us
                  </Link>
                </li>
                <li className="mt-10">
                  <Link
                    href="#"
                    className="btn-neat-filled text-lg"
                    onClick={toggleMenu}
                  >
                    Start a project
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
