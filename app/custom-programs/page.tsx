const CustomProgramsPage = () => {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-3xl font-semibold sm:text-4xl">Custom programs</h1>

        <div className="space-y-4 text-white/90">
          <p>
            If you need a customised program, we can help y
          </p>
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>Personalized programming based on your sport</li>
            <li>Nutrition guidance aligned with your training</li>
            <li>Ongoing adjustments and check-ins</li>
            <li>Direct communication with your coach</li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a
            href="https://www.google.com/"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
            tabIndex={0}
            aria-label="Open Calendly in new tab"
          >
            Free Consultation
          </a>
          <p className="text-sm text-white/70 sm:text-base">
            
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomProgramsPage;
