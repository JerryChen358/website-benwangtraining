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
    <div className="min-h-screen px-6 py-0">
      <div className="mx-auto max-w-6xl">
       

        <section className="mt-10 space-y-10">
        <div className="min-h-screen px-6 py-0">
  <div className="mx-auto max-w-6xl">
    

    <section className="mt-1 sm:mt-10 space-y-12">

      {/* Block 1: Why Choose */}
      <article className="flex flex-col items-center text-center gap-6">
        <div className="space-y-6 text-white/90 max-w-4xl w-full px-3 sm:px-4">
        
          <h2 className="text-xl sm:text-3xl font-['semibold'] [font-variant:small-caps] text-center w-full leading-tight">
            why choose wang training?
          </h2>


          <div className="space-y-2">
            <p className="font-semibold">To increase powerlifting total</p>
            <p className="font-semibold">To build sport-specific strength and endurance</p>
            <p className="font-semibold">To optimise body composition through nutrition and training</p>
            <p className="font-semibold">To increase muscle mass</p>
            <p className="font-semibold">To achieve a "better" physique</p>
          </div>

          <p className="text-sm leading-relaxed sm:text-base ">
          Individual coaching is the most effective way to improve. With our expertise
          in helping lifters, we provide the guidance and structure needed to help you
          achieve your goals.
          </p>

          <h2 className="text-3xl font-['semibold'] [font-variant:small-caps]">
            Think you'll be fine on your own?
          </h2>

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

      {/* Block 2: Coaching Package + Image */}
      <article className="flex flex-col gap-6 sm:flex-row sm:items-start">
        
        {/* Left: Text */}
        <div className="space-y-4 text-white/90 sm:w-1/2">
          <h2 className="text-2xl font-semibold [font-variant:small-caps]">Coaching Package | $50 USD bi-weekly</h2>
          <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed sm:space-y-3 sm:text-base">
            <li>Complimentary 45-minute consultation to assess goals and training background</li>
            <li>Individually tailored training program</li>
            <li>Nutrition guidance included as needed</li>
            <li>
            Regular check-ins and adjustments via video calls (scheduled or on request)
            </li>
            <li>Direct, ongoing support via WhatsApp</li>
    
          </ul>

          <a
            href="https://calendly.com/wangtrainingsystems/consultation"
            target="_blank"
            rel="noreferrer"
            className={buttonClass}
            tabIndex={0}
            aria-label="Open consultation link in a new tab"
          >
            Book Consultation
          </a>
        </div>

        {/* Right: Image */}
        <div className="sm:w-1/2 h-96 overflow-hidden rounded-2xl">
          {/* Replace with your actual image */}
          <img
            src="/vlcsnap-2026-04-10-00h38m20s772.png"
            alt="Coaching"
            className="w-full h-full object-cover object-[50%_57%]"
          />
        </div>

      </article>
      <h1 className="text-3xl font-semibold sm:text-3xl text-center mb-6 [font-variant:small-caps] ">Your genetics set the blueprint; we uncover your potential.</h1>
      <hr className="my-6 border-t border-white/0" />
    </section>
  </div>
</div>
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
