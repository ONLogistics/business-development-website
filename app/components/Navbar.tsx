"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, UsersRound, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navigationLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function isActiveLink(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  }

  return (
    <header className="absolute left-0 top-0 z-[100] w-full bg-transparent">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Go to homepage"
          className="relative block h-14 w-24"
        >
          <Image
            src="/images/ON.png"
            alt="ON Corporations logo"
            fill
            priority
            sizes="96px"
            className="object-contain object-left"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => {
            const active = isActiveLink(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative py-2 text-sm font-medium transition duration-300 ${
                  active
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow-400"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-yellow-400 transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Remote Team Button */}
          <Link
            href="/services?phase=4"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-md border border-yellow-400/45 bg-yellow-400/[0.08] px-5 py-3 text-sm font-semibold text-yellow-300 shadow-[0_0_20px_rgba(250,204,21,0.15)] transition duration-300 hover:border-yellow-300 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_35px_rgba(250,204,21,0.4)]"
          >
            {/* Animated background glow */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/25 to-transparent"
              animate={{
                x: ["-140%", "180%"],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "easeInOut",
              }}
            />

            {/* Pulsing glow */}
            <span className="absolute inset-0 rounded-md shadow-[inset_0_0_18px_rgba(250,204,21,0.08)] transition group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.18)]" />

            <span className="relative z-10 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400 group-hover:bg-black" />
              </span>

              <UsersRound size={16} />

              Remote Team

              <Sparkles
                size={14}
                className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              />
            </span>
          </Link>

          {/* Contact Button */}
          <a
            href="/contact#contact-form"
            className="rounded-md bg-yellow-400 px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-yellow-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/20 text-white backdrop-blur-sm md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              {navigationLinks.map((link) => {
                const active = isActiveLink(link.href);

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className={`border-b border-white/10 py-4 text-sm font-medium transition last:border-b-0 ${
                      active
                        ? "text-yellow-400"
                        : "text-white hover:text-yellow-400"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Mobile Remote Team Button */}
              <Link
                href="/services?phase=4"
                onClick={closeMenu}
                className="group relative mt-6 flex items-center justify-center overflow-hidden rounded-md border border-yellow-400/50 bg-yellow-400/[0.08] px-6 py-3.5 text-sm font-semibold text-yellow-300 shadow-[0_0_25px_rgba(250,204,21,0.15)] transition hover:bg-yellow-400 hover:text-black"
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/25 to-transparent"
                  animate={{
                    x: ["-140%", "180%"],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: "easeInOut",
                  }}
                />

                <span className="relative z-10 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400 group-hover:bg-black" />
                  </span>

                  <UsersRound size={17} />

                  Explore Remote Team

                  <Sparkles size={14} />
                </span>
              </Link>

              {/* Mobile Contact Button */}
              <a
                href="/contact#contact-form"
                onClick={closeMenu}
                className="mt-3 flex justify-center rounded-md bg-yellow-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-yellow-300"
              >
                Contact Us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}