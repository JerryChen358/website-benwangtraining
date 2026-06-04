import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { canUseEmbeddedCheckout } from "@/lib/stripe-program-prices";
import { CheckoutReturnBanner } from "../checkout-return-banner";
import { LifterImageCarousel } from "../lifter-image-carousel";
import { ProgramEmbeddedCheckout } from "../program-embedded-checkout";
import { PROGRAM_ITEMS } from "../program-data";

type ProgramDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
  return PROGRAM_ITEMS.map((program) => ({
    slug: program.slug,
  }));
};

/** Re-evaluate Stripe env on each request (avoids “Unavailable” baked in at build on Vercel). */
export const dynamic = "force-dynamic";

const ProgramDetailPage = async ({ params }: ProgramDetailPageProps) => {
  const { slug } = await params;
  const program = PROGRAM_ITEMS.find((item) => item.slug === slug);

  if (!program) {
    notFound();
  }

  const checkoutReady = canUseEmbeddedCheckout(program.slug);

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 sm:py-12">
      <Suspense fallback={null}>
        <CheckoutReturnBanner />
      </Suspense>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 rounded-xl border border-white/10 bg-black/40 p-4 sm:p-6 md:flex-row">
        {program.galleryImages && program.galleryImages.length >= 2 ? (
          <LifterImageCarousel
            images={program.galleryImages}
            alt={program.title}
            frameClassName="relative mx-auto w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-white/5 aspect-[16/10] sm:aspect-square md:w-1/2"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-lg border border-white/10 bg-white/5 aspect-[16/10] sm:aspect-square md:w-1/2">
            <Image
              src={program.image}
              alt={program.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}

        <div className="flex w-full flex-col md:w-1/2">
          <p className="text-sm font-medium uppercase tracking-wide text-white/60">
            {program.title}
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
            {program.title}
          </h1>
          <p className="mt-3 text-base text-white/80">{program.summary}</p>

          <ul className="mt-5 space-y-2 text-sm text-white/80 sm:text-base">
            {program.details.map((detail) => (
              <li key={detail} className="rounded-md border border-white/10 bg-black/50 p-3">
                {detail}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xl font-semibold text-white">{program.price}</p>

          <ProgramEmbeddedCheckout slug={program.slug} disabled={!checkoutReady} />

          <Link
            href="/programs"
            className="mt-4 inline-flex w-full items-center justify-center rounded-md border border-white/30 px-4 py-2 text-sm text-white/90 transition hover:bg-white/10 sm:w-auto"
          >
            Back to programs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetailPage;
