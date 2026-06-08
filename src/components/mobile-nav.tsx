"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type MobileNavProps = {
  items: NavItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-mono text-xs uppercase tracking-[0.18em] text-white"
      >
        Menu
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[rgba(2,6,14,0.72)] backdrop-blur-sm"
            />

            <motion.aside
              initial={{ opacity: 0, x: 64 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 64 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-4 top-4 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-4 rounded-[2rem] border border-white/10 bg-[rgba(5,10,22,0.92)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-semibold text-white">Navigate</p>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                    Portfolio sections
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/10 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white"
                >
                  Close
                </button>
              </div>

              <nav className="grid gap-2">
                {items.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.04 }}
                    onClick={() => setOpen(false)}
                    className="rounded-[1.2rem] border border-white/8 bg-white/5 px-4 py-4 font-mono text-xs uppercase tracking-[0.18em] text-white transition hover:border-primary/30 hover:bg-primary/10"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <a
                href="/Vijayarajan_CV.pdf"
                download
                className="rounded-full bg-linear-to-r from-primary to-secondary px-5 py-3 text-center font-mono text-xs uppercase tracking-[0.18em] text-slate-950"
              >
                Download Resume
              </a>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}