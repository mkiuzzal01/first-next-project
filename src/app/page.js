import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="hero rounded-2xl bg-base-200 p-8 md:p-14">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <span className="badge badge-primary badge-outline mb-3">Next.js 14 App Router</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Build Fast, Accessible Web Experiences
            </h1>
            <p className="py-5 text-base-content/80">
              A clean multi-route web application powered by Next.js, Tailwind CSS, and DaisyUI
              components with responsive navigation and structured service workflows.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/Services" className="btn btn-primary">Explore Services</Link>
              <Link href="/About" className="btn btn-outline">Learn About Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
