const CustomProgramsPage = () => {
  const programs = [
    {
      title: "Type 1: General Program",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum euismod, nisl sit amet consectetur fermentum, nisl nunc consequat nisi, euismod aliquam nisl nunc eu nisl.",
      image: "/images/program1.jpg",
    },
    {
      title: "Type 2: Customized Program",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur non risus vitae elit interdum tristique. Suspendisse potenti.",
      image: "/images/program2.jpg",
    },
    {
      title: "Type 3: Elite Coaching",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dignissim, velit at convallis gravida, mauris lorem suscipit orci.",
      image: "/images/program3.jpg",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-12">
      {/* WIDEN container */}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-semibold sm:text-4xl">
          Custom programs
        </h1>

        {/* Intro */}
        <div className="space-y-4 text-white/90">
          <p>
            Some trainees require a more tailored approach to meet their
            specific needs. No matter which option you choose, here's what you
            can expect: a 15-60 minute video call, where we learn about your
            goals, current training, and any other relevant information. We will
            provide a full training program, and be available to answer any
            questions.
          </p>
        </div>

        {/* PROGRAM SECTION (NEW) */}
        <div className="mt-16 flex flex-col gap-16">
          {programs.map((program, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start gap-8"
            >
              {/* Text */}
              <div className="md:w-1/2 w-full">
                <h2 className="text-2xl font-bold mb-4">
                  {program.title}
                </h2>
                <p className="text-white/90 leading-relaxed">
                  {program.description}
                </p>
              </div>

              {/* Image */}
              <div className="md:w-1/2 w-full">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-[350px] md:h-[420px] object-cover rounded-2xl shadow-lg"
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