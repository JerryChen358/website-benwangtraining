import Image from "next/image";

const PROGRAM_ITEMS = [
  { id: 1, title: "Program One", image: "/ben1.png" },
  { id: 2, title: "Program Two", image: "/ben2.png" },
  { id: 3, title: "Program Three", image: "/ben3.png" },
  { id: 4, title: "Program Four", image: "/ben4.png" },
] as const;

const ProgramsPage = () => {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold sm:text-4xl">Programs</h1>
        <p className="mt-4 text-white/80"></p>

        <section className="mt-8 rounded-lg border border-white/10 bg-black/40 px-4 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROGRAM_ITEMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/60 p-4"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-white/5">
                  <Image
                    src={program.image}  
                    alt={program.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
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