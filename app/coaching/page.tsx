"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";

const buttonClass =
  "inline-flex items-center justify-center rounded bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base";

const CoachingPage = () => {
  const [isProgramsModalOpen, setIsProgramsModalOpen] = useState(false);

  const handleOpenProgramsModal = useCallback(() => {
    setIsProgramsModalOpen(true);
  }, []);

  const handleCloseProgramsModal = useCallback(() => {
    setIsProgramsModalOpen(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") handleCloseProgramsModal();
    },
    [handleCloseProgramsModal]
  );

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold sm:text-3xl">Your genetics set the blueprint; we uncover your potential.</h1>
        <p className="mt-4 text-white/80">
          If you need one-on-one guidance, this is the place for you.
        </p>

        <section className="mt-10 space-y-10">
          {/* Block 1: image + text */}
          <article className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-white/5 sm:max-w-sm">
              {/* Picture support: uncomment and set src to your image path
              <Image
                src="/coaching-1.png"
                alt="Coach working with an athlete"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              */}
              <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wide text-white/40">
                Image placeholder
              </div>
            </div>
            <div className="space-y-4 text-white/90">
              <h2 className="text-xl font-semibold">Coaching Package</h2>
              <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed sm:space-y-3 sm:text-base">
                <li>Free 45 minute consultation</li>
                <li>
                  We will discuss your goals, current training, and any other relevant information
                </li>
                <li>We will then write a custom training program</li>
                <li>If we deem it necessary, we will provide a nutrition plan</li>
                <li>
                  Periodic video calls to discuss progress, answer questions, and make adjustments
                </li>
                <li>Direct communication through WhatsApp</li>
                <li>$60 bi-weekly (Canadian Dollars)</li>
              </ul>
              <a
                href="https://calendly.com/trdfxs/30min"
                target="_blank"
                rel="noreferrer"
                className={buttonClass}
                tabIndex={0}
                aria-label="Open consultation link in a new tab"
              >
                Book Consultation
              </a>
            </div>
          </article>

          {/* Block 2: image + text */}
          <article className="flex flex-col gap-6 sm:flex-row-reverse sm:items-start">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-white/5 sm:max-w-sm">
              {/* Picture support: uncomment and set src to your image path
              <Image
                src="/coaching-2.png"
                alt="Athlete training with barbell"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              */}
              <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-wide text-white/40">
                Image placeholder
              </div>
            </div>
            <div className="space-y-4 text-white/90">
              <h2 className="text-xl font-semibold">Why choose Wang Training Systems?</h2>
              <p className="text-sm leading-relaxed sm:text-base">
              <p className="font-semibold">-To increase powerlifting total,</p>
              <p className="font-semibold">-To build sport-specific strength and endurance,</p>
              <p className="font-semibold">-To optimise body composition through nutrition and training,</p>
              <p className="font-semibold">-To increase muscle mass,</p>
              <p className="font-semibold">-To achieve a "better" physique.</p>
              </p>
              <p className="text-sm leading-relaxed sm:text-base">
                Individual coaching is the most effective way to improve. With our expertise in helping lifters, we can guarantee
                guidance in the right direction. We will identify what you expect out of training, 
                and lead you accordingly. 
              </p>
              
              <h2 className="text-xl font-semibold">Think you'll be fine on your own?</h2>
              <button
                type="button"
                onClick={handleOpenProgramsModal}
                className={buttonClass}
                tabIndex={0}
                aria-label="Open programs options"
                aria-haspopup="dialog"
              >
                Programs
              </button>
            </div>
          </article>
        </section>
      </div>

      {isProgramsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          onClick={handleCloseProgramsModal}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-labelledby="programs-modal-title"
        >
          <div
            className="w-full max-w-md rounded-lg border border-white/20 bg-black p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <h3 id="programs-modal-title" className="mb-4 text-lg font-semibold text-white">
              Choose an option
            </h3>
            <div className="flex flex-col gap-3">
              <Link
                href="/programs"
                onClick={handleCloseProgramsModal}
                className={buttonClass}
                tabIndex={0}
                aria-label="Go to Programs page"
              >
                Programs
              </Link>
              <Link
                href="/custom-programs"
                onClick={handleCloseProgramsModal}
                className={buttonClass}
                tabIndex={0}
                aria-label="Go to Custom programs page"
              >
                Custom programs
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoachingPage;
