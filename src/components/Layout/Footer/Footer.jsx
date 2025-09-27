import Link from "next/link";

const Footer = () => {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-6 border-t border-base-300">
      <nav className="grid grid-flow-col gap-5 text-sm font-medium">
        <Link href="/" className="link link-hover">Home</Link>
        <Link href="/About" className="link link-hover">About</Link>
        <Link href="/Services" className="link link-hover">Services</Link>
        <Link href="/Blog" className="link link-hover">Blog</Link>
        <Link href="/Contact" className="link link-hover">Contact</Link>
      </nav>
      <aside>
        <p className="text-sm text-base-content/75">
          Copyright &copy; {new Date().getFullYear()} - All rights reserved by First Next Studio
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
