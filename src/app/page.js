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

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg">App Router Architecture</h2>
            <p className="text-sm text-base-content/75">Organized route segments with shared persistent layouts and fast client transitions.</p>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg">DaisyUI Components</h2>
            <p className="text-sm text-base-content/75">Consistent design tokens, cards, forms, and responsive navigation utilities.</p>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg">Ready for Production</h2>
            <p className="text-sm text-base-content/75">Font optimization with next/font and clean SEO metadata defaults across routes.</p>
          </div>
        </div>
      </section>

      <section className="stats stats-vertical lg:stats-horizontal shadow w-full border border-base-200">
        <div className="stat">
          <div className="stat-title">Routes Configured</div>
          <div className="stat-value text-primary">5 Pages</div>
          <div className="stat-desc">Home, About, Services, Blog, Contact</div>
        </div>
        <div className="stat">
          <div className="stat-title">UI Framework</div>
          <div className="stat-value">DaisyUI</div>
          <div className="stat-desc">Tailwind CSS utility styling</div>
        </div>
        <div className="stat">
          <div className="stat-title">Deployment Target</div>
          <div className="stat-value">Vercel</div>
          <div className="stat-desc">Edge-ready Next.js 14 runtime</div>
        </div>
      </section>
    </div>
  );
}
