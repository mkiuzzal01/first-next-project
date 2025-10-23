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
    </div>
  );
};

export default About;
