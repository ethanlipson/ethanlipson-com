"use client";

import { Ubuntu } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import "tailwindcss/tailwind.css";
import "../../app/hamburgers.css";

const ubuntu = Ubuntu({ subsets: ["latin"], weight: "400" });

interface Props {
  highlightWriting?: boolean;
  highlightAbout?: boolean;
  startWithCloseAnimation?: boolean;
}

export default function Navbar({
  highlightWriting,
  highlightAbout,
  startWithCloseAnimation,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const home = (
    <Link href="/" className="text-white text-3xl">
      Ethan Lipson
    </Link>
  );
  const writing = (
    <Link
      href="/writing"
      className={`${
        highlightWriting ? "text-white" : "text-[#b4b4b4]"
      } transition hover:text-white text-xl`}
    >
      Writing
    </Link>
  );
  const about = (
    <Link
      href="/about"
      className={`${
        highlightAbout ? "text-white" : "text-[#b4b4b4]"
      }  transition hover:text-white text-xl`}
    >
      About
    </Link>
  );

  return (
    <nav className={`${ubuntu.className} @container`}>
      <div
        className={`transition-all duration-300 ${
          menuOpen ? "max-h-64" : "max-h-24"
        } overflow-hidden`}
      >
        <div className="@xl:hidden flex flex-col items-center justify-center py-8 gap-12 bg-black uppercase tracking-widest">
          <button
            className={`absolute left-2 top-6 hamburger hamburger--collapse ${
              menuOpen ? "is-active" : ""
            }`}
            type="button"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </button>
          {home}
          {writing}
          {about}
        </div>
        <div className="@xl:flex hidden flex-row items-center justify-center py-8 gap-12 bg-black uppercase tracking-widest">
          {writing}
          {home}
          {about}
        </div>
      </div>
    </nav>
  );
}
