"use client";

import { useState } from "react";
import { nav } from "@/content/site";
import { LogoMark } from "./Logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Expedition Labs home">
          <LogoMark className="logo-mark" />
          Expedition Labs
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav
          id="site-nav"
          className={`site-nav${open ? " open" : ""}`}
          aria-label="Main"
          onClick={(e) => {
            if ((e.target as HTMLElement).tagName === "A") setOpen(false);
          }}
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">
            Contact us
          </a>
        </nav>
      </div>
    </header>
  );
}
