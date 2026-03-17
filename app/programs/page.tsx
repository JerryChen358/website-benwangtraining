import Image from "next/image";

const PROGRAM_ITEMS = [
  { id: 1, title: "Program One" },
  { id: 2, title: "Program Two" },
  { id: 3, title: "Program Three" },
  { id: 4, title: "Program Four" },
] as const;

const ProgramsPage = () => {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold sm:text-4xl">Programs</h1>
        <p className="mt-4 text-white/80">
          Explore our range of training options tailored to different goals and
          experience levels.
        </p>

        <section className="mt-8 rounded-lg border border-white/10 bg-black/40 px-4 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROGRAM_ITEMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/60 p-4"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-white/5">
                  {
                  <Image
                    src="/ben1.png"
                    alt={program.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  }
                  <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wide text-white/40">
                    Image placeholder
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {program.title}
                  </h2>
                  <p className="mt-1 text-sm text-white/70">$10</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProgramsPage;
