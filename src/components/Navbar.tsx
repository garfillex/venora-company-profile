"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WA, external } from "@/lib/contact";

const links = [
  { href: "#fitur", label: "Fitur" },
  { href: "#solusi", label: "Solusi" },
  { href: "#harga", label: "Harga" },
  { href: "#bantuan", label: "Bantuan" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:px-6">
        <a href="#" aria-label="Venora, ke atas">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-stone transition-colors duration-200 hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#masuk"
            className="rounded-md px-3 py-2 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-mist"
          >
            Masuk
          </a>
          <a
            href={WA.demo}
            {...external}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-ink"
          >
            Minta Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 rounded-md p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div id="menu-hp" className="border-t border-line bg-white px-4 pb-4 md:hidden">
          <ul className="divide-y divide-line">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[15px] font-medium text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href="#masuk" className="rounded-md border border-line py-2.5 text-center text-sm font-semibold text-ink">
              Masuk
            </a>
            <a href={WA.demo} {...external} className="rounded-md bg-accent py-2.5 text-center text-sm font-semibold text-white">
              Minta Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
