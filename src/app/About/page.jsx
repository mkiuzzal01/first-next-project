export const metadata = {
  title: "About",
};

const About = () => {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-3xl font-bold">About First Next Project</h1>
        <p className="text-base-content/80">
          This application demonstrates clean file-based routing, shared layout composition,
          and accessible UI design with Next.js App Router and DaisyUI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Component Modularity</h2>
            <p className="text-sm text-base-content/80">
              Shared layout navigation and footer live cleanly under src/components/Layout for consistent cross-page behavior.
            </p>
          </div>
        </div>
        <div className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Responsive Craftsmanship</h2>
            <p className="text-sm text-base-content/80">
              Every view adapts fluidly between mobile hamburger menus and multi-column desktop grids.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
