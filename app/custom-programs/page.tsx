const CustomProgramsPage = () => {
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
    <div className="min-h-screen px-6 py-12">
      {/* WIDEN container */}
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Custom Programs
        </h1>

        {/* Intro */}
        <div className="mt-6 space-y-4 text-white/90">
          <p>
            Some trainees require a more tailored approach to meet their specific needs.
            Regardless of the option you choose, we begin with a 15–60 minute video consultation to 
            understand your goals, current training, and relevant background. Based on this, 
            you’ll receive a fully customized training program, along with ongoing support to
             answer questions and guide your progress. Programs are spreadsheets with modifiable cells for unlimited repeatability.
          </p>
          <p>
          Disclaimer: we specialize in strength and performance development, not Olympic weightlifting technique. 
          While we may incorporate cleans and their variations to develop power, athletes seeking technical coaching in the snatch or clean & jerk would be better served
          by a dedicated weightlifting coach.
          </p>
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

        {/* CTA */}
        <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a
            href="https://www.google.com/"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
          >
            Free Consultation
          </a>
        </div>
      </div>
    </div>
  );
};

export default CustomProgramsPage;