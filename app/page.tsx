import Link from "next/link";

const MainPage = () => {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col px-6 py-6">
      <div className="mx-auto w-full max-w-6xl">
        <section className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <h1 className="hidden sm:block text-3xl font-semibold sm:text-4xl">Wang Training Systems</h1>
            <p className="mt-0 sm:mt-2 text-base sm:text-lg font-serif text-white/100">
              We provide quality coaching, programming, exercise and nutrition advice.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-auto shrink-0 rounded bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black sm:text-base"
            tabIndex={0}
            aria-label="Go to contact page"
          >
            Contact Us
          </Link>
        </section>
      </div>

      <div className="mx-auto mt-3 w-full max-w-6xl flex-1">
        <section className="relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black md:h-[70vh] md:max-h-[70vh]">
          <video
            className="h-[calc(100vh-160px)] w-full object-contain md:h-full"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Background video on the home page"
          >
            <source src="/home_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </section>
      </div>
      {/* Attribution text below video */}
      <div className="mx-auto mt-2 w-full max-w-6xl text-center">
        <p className="text-xs text-gray-400">
          <a
            href="https://www.vecteezy.com/free-vector/w"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            W Vectors by Vecteezy
          </a>
        </p>
      </div>
      
    </div>
  );
};

export default MainPage;
