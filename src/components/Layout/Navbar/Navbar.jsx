import Link from "next/link";
import React from "react";

const Navbar = () => {
  const navLink = (
    <>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/About">About</Link>
      </li>
      <li>
        <Link href="/Services">Services</Link>
      </li>
      <li>
        <Link href="/Blog">Blog</Link>
      </li>
      <li>
        <Link href="/Contact">Contact</Link>
      </li>
    </>
  );

  return null;
};

export default Navbar;
