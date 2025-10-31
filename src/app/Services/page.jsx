import Link from "next/link";

export const metadata = {
  title: "Services",
};

const SERVICES = [
  {
    title: "Full-Stack Web Apps",
    badge: "Popular",
    description: "End-to-end Next.js and Express platforms with REST APIs and database integration.",
    deliverables: ["App Router Setup", "Responsive UI", "API Integration"],
  },
  {
    title: "UI Design Systems",
    badge: "Frontend",
    description: "Reusable Tailwind CSS and DaisyUI component libraries tailored for speed.",
    deliverables: ["Design Tokens", "Accessible Controls", "Dark/Light Support"],
  },
  {
    title: "Performance Optimization",
    badge: "Audit",
    description: "Bundle trimming, font loading optimization, and Core Web Vitals tuning.",
    deliverables: ["Asset Caching", "Code Splitting", "SEO Metadata"],
  },
];

const ServicesPage = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Our Services</h1>
        <p className="text-base-content/75">Structured engineering capabilities for modern web applications.</p>
      </div>
    </div>
  );
};

export default ServicesPage;
