"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/Hassan.jpg"
            alt="Mubashar Hassan"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-bold text-lg">Malik Mubashar Hassan</span>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700"
          aria-label="Toggle Menu"
        >
          ☰
        </button>

        <ul
          className={`md:flex gap-6 ${
            open ? "block mt-3" : "hidden md:flex"
          }`}
        >
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
