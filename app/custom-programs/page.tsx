
const CustomProgramsPage = () => {
  const SHOW_PAGE = false;
  if (!SHOW_PAGE) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-6">
        <div>
          <h1 className="text-2xl font-semibold">Coming soon.</h1>
          <p className="mt-2 text-white/70">
            This section is currently in development.
          </p>
        </div>
      </div>
    );
  }


  const programs = [
    {
      title: "Type 1: Single Power Lift | $60 USD",
      description:
        "Squat, bench press, deadlift, or strict press. For anyone needing personalised programming for a specific lift. Anywhere from 6-12 weeks for one training cycle.",
      image: "/vlcsnap-2026-04-07-21h29m55s261.png",
    },
    {
      title: "Type 2: Customized Program | $80 USD",
      description:
        "Designed for individuals with one specific goal; i.e., powerlifting total/sub-total, bodybuilding physique/size, athletic development, or other combinations. ",
      image: "/images/program2.jpg",
    },
    {
      title: "Type 3: Total Coaching | $110 USD",
      description:
        "",
      image: "/vlcsnap-2025-11-11-12h09m43s165.png",
    },
  ];
  
  return (
    <div className="min-h-screen px-6 py-4 sm:py-6">
      {/* WIDEN container */}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-3xl sm:text-5xl font-['semibold'] [font-variant:small-caps]">custom programs</h1>

        {/* Intro */}
        <div className="mt-6 space-y-4 text-white/90">
          <p>
            Some trainees require a more tailored approach to meet their specific needs.
            Regardless of the option you choose, we begin with a 15–60 minute video consultation to 
            understand your goals, current training, and relevant background. Based on this, 
            you’ll receive a fully customized training program, along with ongoing support to
             answer questions and guide your progress. Programs are spreadsheets with modifiable cells for unlimited repeatability.
          </p>
        
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="https://calendly.com/wangtrainingsystems/one-hour-consultation"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
          >
            Book Free Consultation
          </a>
        </div>

        {/* PROGRAM SECTION (NEW) */}
        <div className="mt-14 flex flex-col gap-14">
          {programs.map((program, index) => (
            <div key={index} className="flex flex-col gap-5">
              {/* Text */}
              <div className="mx-auto w-full max-w-3xl">
                <h2 className="mb-3 text-2xl font-bold">
                  {program.title}
                </h2>
                <p className="text-white/90 leading-relaxed">
                  {program.description}
                </p>
              </div>

              {/* Image */}
              <div className="mx-auto w-full max-w-3xl">
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-[280px] w-full rounded-2xl object-cover shadow-lg sm:h-[340px] md:h-[500px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomProgramsPage;