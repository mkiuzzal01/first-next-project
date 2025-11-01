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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <div key={service.title} className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body">
              <div className="flex items-center justify-between gap-2">
                <h2 className="card-title text-lg">{service.title}</h2>
                <span className="badge badge-secondary badge-sm">{service.badge}</span>
              </div>
              <p className="text-sm text-base-content/75">{service.description}</p>
              <ul className="mt-2 space-y-1 text-xs text-base-content/70 list-disc list-inside">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="card-actions justify-end mt-4">
                <Link href="/Contact" className="btn btn-outline btn-sm">Request Info</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
