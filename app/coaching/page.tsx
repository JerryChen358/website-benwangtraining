"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import CoachingForm from "./components/form";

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
      <div className="mx-auto max-w-6xl space-y-12">

        {/* Block 1: Why Choose */}
        <article className="flex flex-col items-center text-center gap-3 sm:gap-6">
          <div className="w-full max-w-4xl space-y-2 px-3 sm:px-4 text-white/90">

            <h2 className="w-full text-center text-2xl leading-tight font-['semibold'] font-[cambria] [font-variant:small-caps] sm:text-3xl">
              why choose wang training?
            </h2>

            <div className="space-y-2">
              <p className="text-sm rounded-lg bg-zinc-700 px-4 py-2 font-semibold">
                To increase powerlifting total
              </p>
              <p className="text-sm rounded-lg bg-zinc-700 px-4 py-2 font-semibold">
                To build sport-specific strength and endurance
              </p>
              <p className="text-sm rounded-lg bg-zinc-700 px-4 py-2 font-semibold">
                To optimise body composition through nutrition and training
              </p>
              <p className="text-sm rounded-lg bg-zinc-700 px-4 py-2 font-semibold">
                To increase muscle mass
              </p>
              <p className="text-sm rounded-lg bg-zinc-700 px-4 py-2 font-semibold">
                To achieve a "better" physique
              </p>
            </div>

            <p className="mx-auto pt-2 py-2 text-sm leading-relaxed sm:text-lg font-['cambria']">
              Individual coaching is the most effective way to improve. With our expertise
              in helping lifters, we have the guidance and structure needed to help you
              achieve your goals.
            </p>

            <hr className="my-3 border-t-2 border-white/25 max-w-prose mx-auto" />
            <div className="space-y-2 sm:space-y-6">
              <h2 className="pt-2 text-3xl font-['semibold'] [font-variant:small-caps] font-[cambria]">
                Think you'll be fine on your own?
              </h2>

              <button
                type="button"
                onClick={handleOpenProgramsModal}
                className={buttonClass}
                aria-label="Open programs options"
                aria-haspopup="dialog"
              >
                Programs
              </button>
            </div>
          </div>
        </article>
        <section className="flex justify-center" aria-labelledby="coaching-form-heading">
          <div className="w-full max-w-xl space-y-4">
            <h2 id="coaching-form-heading" className="text-2xl font-semibold [font-variant:small-caps] text-white">
              apply for coaching
            </h2>
            <CoachingForm />
          </div>
        </section>
        {/* Block 3: Coaching Package + Image */}
        <article className="flex flex-col gap-6 justify-center sm:flex-row sm:items-center">

          <div className="w-full max-w-prose space-y-4 text-white/90 sm:w-1/2">
            <h2 className="text-2xl font-semibold [font-variant:small-caps]">
              Coaching 
            </h2>

            <div className="space-y-3 text-sm leading-relaxed font-['cambria'] sm:text-lg">
              <p>
              Fill out the preliminary form. This reduces unnecessary consultation time going over information that could be 
              expressed in a form. After submission, we will contact you to arrange an hour-long online meeting. 
              </p>
              <p>
              Still bring your training history and any information which may be relevant.
              The core of our services is to provide an individually tailored program.
              This will be ready in a few days following confirmation, so you can resume or begin training as soon as possible.              
              </p>
              <p>
              Ben Wang is a certified nutritionist and will handle any nutrition-related issues or questions. Every program also includes a dedicated nutrition component built around your goals and the requirements of your training.
              </p>
              <p>
              In addition to ongoing WhatsApp support, periodic check-ins through video call are recommended and available upon request.
              </p>
              {/*
              <p className="mt-3 text-sm font-semibold leading-relaxed sm:text-base"> 
              Additional Client Deal 
              </p>
              <p className="mt-3 text-sm leading-relaxed sm:text-base"> 
              For each additional client you refer, you will receive $15 USD off your total coaching payments. This does not exceed your total coaching payments, and excess referrals will generate $15 . 
              </p>
              */}
            </div>
            
            {/*
            <a
              href="https://calendly.com/wangtrainingsystems/one-hour-consultation"
              target="_blank"
              rel="noreferrer"
              className={buttonClass}
            >
              Book Consultation
            </a>
            */}
          </div>
          
          {/*
          <div className="h-96 overflow-hidden rounded-2xl sm:w-2/5">
            <img
              src="/vlcsnap-2026-04-10-00h38m20s772.png"
              alt="Coaching"
              className="h-full w-full object-cover object-[50%_57%]"
            />
          </div>
          */}
        </article>


        <div className="space-y-0">
          <img
            src="/wang logo white on black.png"
            alt="Wang Training Systems"
            className="w-48 sm:w-64 md:w-80 h-auto mx-auto"
          />

          <p className="text-center text-3xl font-['semibold'] [font-variant:small-caps]">
            Your genetics set the blueprint; we uncover your potential.
          </p>
        </div>

        <hr className="border-t border-white/0" />

      </div>

      {/* Modal */}
      {isProgramsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          onClick={handleCloseProgramsModal}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md rounded-lg border border-white/20 bg-black p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-4 text-lg font-semibold text-white">
              Choose an option
            </h3>

            <div className="flex flex-col gap-3">
              <Link href="/programs" onClick={handleCloseProgramsModal} className={buttonClass}>
                Programs
              </Link>
              <Link href="/custom-programs" onClick={handleCloseProgramsModal} className={buttonClass}>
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