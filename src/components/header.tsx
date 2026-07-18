import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isMobile) setIsOpen(false);
  }, [isMobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b-[3px] border-black bg-[#e3ff40]">
        <nav className="page-wrap flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 no-underline group">
            <div className="w-9 h-9 bg-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_#000] group-hover:shadow-[1px_1px_0px_#000] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                <circle
                  cx="7"
                  cy="12"
                  r="4.5"
                  fill="#e3ff40"
                  stroke="#000"
                  strokeWidth="2.5"
                />

                <circle
                  cx="17"
                  cy="12"
                  r="4.5"
                  fill="#e3ff40"
                  stroke="#000"
                  strokeWidth="2.5"
                />

                <rect x="6" y="9" width="12" height="6" fill="#e3ff40" />

                <path
                  d="M 6 9 L 18 9"
                  stroke="#000"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 6 15 L 18 15"
                  stroke="#000"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <rect
                  x="5.5"
                  y="7"
                  width="3"
                  height="2.5"
                  rx="0.8"
                  fill="#000"
                />
                <rect
                  x="5.5"
                  y="14.5"
                  width="3"
                  height="2.5"
                  rx="0.8"
                  fill="#000"
                />
                <rect
                  x="15.5"
                  y="7"
                  width="3"
                  height="2.5"
                  rx="0.8"
                  fill="#000"
                />
                <rect
                  x="15.5"
                  y="14.5"
                  width="3"
                  height="2.5"
                  rx="0.8"
                  fill="#000"
                />

                <path
                  d="M 9.5 10 L 9.5 14"
                  stroke="#000"
                  strokeWidth="1"
                  opacity="0.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 14.5 10 L 14.5 14"
                  stroke="#000"
                  strokeWidth="1"
                  opacity="0.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 12 10.5 L 12 13.5"
                  stroke="#000"
                  strokeWidth="1"
                  opacity="0.15"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="font-heading text-lg uppercase tracking-tight text-black">
              BONKEST
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="brutal-btn brutal-btn-primary">
              Get Started
            </a>
          </div>

          {isMobile && (
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-black bg-white shadow-[3px_3px_0px_#000] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <div className="w-5 flex flex-col gap-1">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block h-[2.5px] w-full bg-black rounded-full"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-[2.5px] w-full bg-black rounded-full"
                />
                <motion.span
                  animate={
                    isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                  }
                  className="block h-[2.5px] w-full bg-black rounded-full"
                />
              </div>
            </button>
          )}
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && isMobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -20, scaleY: 0.95 }}
              transition={{ duration: 0.25 }}
              className="fixed left-4 right-4 top-20 z-40"
              style={{ transformOrigin: "top center" }}
            >
              <div className="rounded-xl border-[3px] border-black bg-white shadow-[6px_6px_0px_#000] overflow-hidden">
                <div className="p-5">
                  <div className="space-y-1">
                    {navItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-3 rounded-full font-sans font-bold text-sm uppercase tracking-wide text-black hover:bg-black hover:text-[#e3ff40] transition-all"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                  <div className="my-4 h-[3px] bg-black" />
                  <a
                    href="#"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center brutal-btn brutal-btn-primary"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
