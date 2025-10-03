"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/About" },
  { label: "Services", href: "/Services" },
  { label: "Blog", href: "/Blog" },
  { label: "Contact", href: "/Contact" },
];

const Navbar = () => {
  const pathname = usePathname();

  const navLink = NAV_ITEMS.map((item) => {
    const isActive = pathname === item.href;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          className={isActive ? "font-semibold text-primary bg-primary/10" : ""}
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return (
    <div className="border-b border-base-200 bg-base-100 sticky top-0 z-20">
      <div className="navbar max-w-6xl mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Toggle Menu">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              {navLink}
            </ul>
          </div>
          <Link href="/" className="btn btn-ghost text-xl font-bold">
            First Next Project
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">{navLink}</ul>
        </div>
        <div className="navbar-end">
          <Link href="/Contact" className="btn btn-primary btn-sm">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
