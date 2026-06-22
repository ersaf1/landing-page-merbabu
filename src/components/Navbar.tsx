"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/jalur", label: "Jalur Pendakian" },
  { href: "/galeri", label: "Galeri" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Merbabu Explore Home"
          >
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300",
                scrolled ? "bg-primary" : "bg-white/20 backdrop-blur-sm"
              )}
            >
              <Mountain
                className={cn(
                  "w-4 h-4 transition-colors duration-300",
                  scrolled ? "text-white" : "text-white"
                )}
              />
            </div>
            <span
              className={cn(
                "font-heading font-bold text-lg tracking-tight transition-colors duration-300",
                scrolled ? "text-foreground" : "text-white"
              )}
            >
              Merbabu Explore
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 group",
                      scrolled
                        ? active
                          ? "text-primary"
                          : "text-foreground/70 hover:text-foreground"
                        : active
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.div
                        layoutId="nav-pill"
                        className={cn(
                          "absolute inset-0 rounded-full -z-10",
                          scrolled ? "bg-primary/10" : "bg-white/15"
                        )}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center">
            <Link
              href="/jalur#booking"
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
                scrolled
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-white text-primary hover:bg-white/90"
              )}
            >
              Booking Pendakian
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors duration-300",
              scrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-white/98 backdrop-blur-md border-b border-border shadow-lg md:hidden"
          >
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 pb-1">
                <Link
                  href="/jalur#booking"
                  className="block w-full text-center px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Booking Pendakian
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
