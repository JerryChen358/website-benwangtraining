import Image from "next/image";
import Link from "next/link";

import { LifterImageCarousel } from "./lifter-image-carousel";
import { PROGRAM_ITEMS } from "./program-data";

const ProgramsPage = () => {
  return (
    <div className="min-h-screen px-6 py-4">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center mb-3 text-3xl sm:text-5xl font-['semibold'] [font-variant:small-caps]">wang system programs</h1>
        <p className="text-center text-white/80 text-sm sm:text-base">
        Complete your purchase, enter your email, and receive instant access to the program PDF.
        </p>

        <section className="mt-3 rounded-lg border border-white/10 bg-black/40 px-4 py-2 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROGRAM_ITEMS.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group block rounded-lg border border-white/10 bg-black/60 p-4 transition hover:border-white/30 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                {program.galleryImages && program.galleryImages.length >= 2 ? (
                  <LifterImageCarousel
                    images={program.galleryImages}
                    alt={program.title}
                    frameClassName="relative aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-white/5"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  />
                ) : (
                  <div className="relative aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-white/5">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover transition group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    />
                  </div>
                )}

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {program.title}
                  </h2>
                  <p className="mt-1 text-sm text-white/70">{program.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProgramsPage;