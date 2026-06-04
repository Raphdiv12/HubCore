"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
];

// ─── Animated hamburger icon ─────────────────────────────────────────────────
// Three SVG lines morph into an X using rotation + translation.
// All transforms are GPU-composited — no layout shifts.
function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="relative block w-5 h-4" aria-hidden>
      {/* Top bar: slides down and rotates 45° */}
      <motion.span
        className="absolute left-0 w-full h-[1.5px] bg-current rounded-full"
        style={{ top: "2px", transformOrigin: "center" }}
        animate={isOpen ? { rotate: 45, y: 5.25 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />
      {/* Middle bar: fades out */}
      <motion.span
        className="absolute left-0 top-[7.25px] w-full h-[1.5px] bg-current rounded-full"
        style={{ transformOrigin: "center" }}
        animate={isOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.15, ease: "easeInOut" }}
      />
      {/* Bottom bar: slides up and rotates -45° */}
      <motion.span
        className="absolute left-0 w-full h-[1.5px] bg-current rounded-full"
        style={{ bottom: "2px", transformOrigin: "center" }}
        animate={isOpen ? { rotate: -45, y: -5.25 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />
    </span>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [introDelay, setIntroDelay] = useState(0.2);
  const pathname = usePathname();
  const lenis = useLenis();
  const transitionLockRef = useRef(false);

  const startTransitionLock = useCallback(() => {
    transitionLockRef.current = true;
    setTimeout(() => {
      transitionLockRef.current = false;
    }, 400);
  }, []);

  const closeMenu = useCallback(() => {
    if (transitionLockRef.current) return;
    setMobileOpen(false);
    startTransitionLock();
  }, [startTransitionLock]);

  const toggleMenu = useCallback(() => {
    if (transitionLockRef.current) return;
    setMobileOpen((v) => {
      startTransitionLock();
      return !v;
    });
  }, [startTransitionLock]);

  // Passive scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ESC key closes menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Lock Lenis scroll while menu is open
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [mobileOpen, lenis]);

  // Close mobile menu on route change if it is currently open
  useEffect(() => {
    if (mobileOpen) {
      // Defer execution to avoid synchronous cascading render warnings
      const deferTimer = setTimeout(() => {
        closeMenu();
      }, 0);
      return () => clearTimeout(deferTimer);
    }
  }, [pathname, mobileOpen, closeMenu]);

  // Safely determine intro reveal delay on mount to avoid hydration mismatches
  useEffect(() => {
    const isFirstVisit = typeof window !== "undefined" && sessionStorage.getItem("hc_intro_seen") === "1";
    if (isFirstVisit) {
      setIntroDelay(5.2);
    }
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: introDelay, ease: [0.19, 1, 0.22, 1] }}
        className={cn(
          "fixed top-0 w-full z-50 will-change-transform",
          "transition-[padding,background-color] duration-300",
          scrolled
            ? "bg-background/95 py-4 border-b border-accent/[0.06]"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-heading font-bold tracking-tighter text-accent"
            onClick={closeMenu}
          >
            HubCore
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                // motion.div propagates whileHover to all children via variant context
                <motion.div
                  key={link.label}
                  className="relative flex flex-col items-center"
                  whileHover="hovered"
                  animate={isActive ? "active" : "idle"}
                >
                  {/* Y micro-lift — runs on GPU compositor, no layout cost */}
                  <motion.div
                    variants={{
                      idle:    { y: 0 },
                      active:  { y: 0 },
                      hovered: { y: -2 },
                    }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm font-medium transition-colors duration-[180ms]",
                        isActive ? "text-accent" : "text-accent/55 hover:text-accent"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>

                  {/* Center-out underline — driven by Framer Motion, not Tailwind group */}
                  <motion.span
                    className="absolute -bottom-0.5 h-[1.5px] bg-accent rounded-full"
                    variants={{
                      idle:    { width: 0,    x: "-50%", left: "50%" },
                      active:  { width: "100%", x: "-50%", left: "50%" },
                      hovered: { width: "100%", x: "-50%", left: "50%" },
                    }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.div>
              );
            })}

            <Link
              href="/contact"
              className="text-sm font-semibold px-5 py-2.5 bg-accent text-background rounded-full hover:bg-highlight transition-colors duration-300"
            >
              Let&apos;s talk
            </Link>
          </nav>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2 text-accent rounded-lg hover:bg-accent/5 transition-colors"
          >
            <HamburgerIcon isOpen={mobileOpen} />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop — click to close */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[55] bg-accent/25 md:hidden"
              onClick={closeMenu}
              aria-hidden
            />

            {/* Drawer panel — tween instead of spring to eliminate any residual bounce */}
            <motion.div
              id="mobile-menu"
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0,      opacity: 1 }}
              exit={{    x: "100%", opacity: 0 }}
              transition={{
                duration: 0.28,
                ease: [0.4, 0, 0.2, 1], // Material-style decelerate — no overshoot
              }}
              className="fixed top-0 right-0 bottom-0 w-[75vw] max-w-sm z-[60] bg-background flex flex-col pt-20 pb-12 px-8 md:hidden border-l border-accent/10"
            >
              {/* In-drawer close button — explicit, always visible */}
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="absolute top-5 right-6 p-2 text-accent hover:text-highlight transition-colors"
              >
                <HamburgerIcon isOpen={true} />
              </button>

              {/* Nav links — staggered reveal + tap press feedback */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.06 * i + 0.1, // 60ms stagger, starts at 100ms
                    }}
                  >
                    <motion.div whileTap={{ opacity: 0.5 }}>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className="block py-4 text-2xl font-heading font-bold text-accent border-b border-accent/10 active:text-accent/50 transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </motion.div>
                ))}
              </nav>

              {/* CTA at bottom */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
                className="mt-auto"
              >
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="block w-full text-center py-4 bg-accent text-background font-semibold rounded-full hover:bg-highlight transition-colors duration-300"
                >
                  Let&apos;s talk
                </Link>
                <p className="text-center text-sm text-accent/40 mt-4">Lagos, Nigeria</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
