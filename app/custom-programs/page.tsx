
const CustomProgramsPage = () => {
  const SHOW_PAGE = true;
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
      title: "Powerlifting | $60+ USD",
      description:
        "Personalised programming for full powerlifting totals or specific lifts (e.g. bench-only or squat/bench emphasis), with scope and pricing finalised during the consultation.",
      image: "/vlcsnap-2026-04-07-21h29m55s261.png",
    },
    {
      title: "Physique Development | $60+ USD",
      description:
        "A hypertrophy system for individuals looking to build muscle, improve body composition, or develop a more aesthetic physique. Nutrition support from a licensed dietitian (Ben) is available upon request and can be added to support physique goals. Scope and pricing adjust accordingly. ",
      image: "/vlcsnap-2026-05-03-16h09m32s804.png",
    },
  ];
  
  return (
    <div className="min-h-screen px-6 py-4 sm:py-6">
      {/* WIDEN container */}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-1 text-3xl sm:text-5xl text-center font-['semibold'] [font-variant:small-caps]">custom programs</h1>
        <p className="text-center text-white/90 text-sm sm:text-base">
        Some trainees require a more tailored approach to meet their specific needs. 
        </p>
        <hr className="my-3 border-t-2 border-white/40" />
        {/* Intro */}
        <div className="mt-2 justify-center space-y-4 text-white/90 text-sm leading-relaxed sm:text-base">
          <p>
          Following an initial consultation, you'll receive a fully customized training program built around your goals, 
          training history, recovery capacity, and available equipment. Direct contact through WhatsApp is included to answer questions, 
          provide guidance, and help you navigate challenges throughout the training process. <br/>
          Programs are delivered as spreadsheets with modifiable cells, allowing for repeatability. 
          The goal isn't to make you dependent on coaching; a tailored, well-designed program can continue driving progress with minimal adjustments over time.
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
                <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                  {program.description}
                </p>
              </div>

              {/* Image */}
              <div className="mx-auto w-full max-w-lg">
                <div className="scale-100 transform">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-[200px] w-full rounded-2xl object-cover shadow-lg sm:h-[240px] md:h-[350px]"
                  />
                </div>
              </div>
            </div>
            
          ))}
          <div className="space-y-0">
          <hr className="my-0 border-t-2 border-white/40" />
          <img
            src="/wang logo white on black.png"
            alt="Wang Training Systems"
            className="w-48 sm:w-64 md:w-80 h-auto mx-auto"
          />

          <p className="text-center text-3xl font-['semibold'] [font-variant:small-caps]">
            Your genetics set the blueprint; we uncover your potential.
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default CustomProgramsPage;