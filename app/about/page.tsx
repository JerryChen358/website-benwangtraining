import Image from "next/image";

/**
 * PSEUDOCODE FOR ABOUT PAGE:
 *
 * 1. Create a container with max-width for centered content
 * 2. Add a heading section with "About" / "Our Mission" title
 * 3. First image row (horizontal line):
 *    - One flex/grid row containing: Jerry.png, another.png
 *    - Optional third image: add another <div> with <Image src="/third.png" ... /> inside the same row
 *    - Use flex or grid (e.g. grid-cols-2 or grid-cols-3) so images sit on same horizontal line
 *    - Each image: Next.js Image, fill or fixed dimensions, object-cover, rounded border
 * 4. "Who is Ben Wang?" section: heading + body text in Times New Roman (font-times)
 * 5. "What will you get from us?" section: same structure
 * 6. To add the third picture: duplicate one of the image <div> blocks below, set src="/YourThirdImage.png", keep same classes
 */

const AboutPage = () => {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl sm:text-4xl font-['Times_New_Roman'] [font-variant:small-caps]">Who is ben wang?</h1>

        <div className="mb-12 space-y-8">
          <p className="text-base text-white/90">
          Ben is a competitive natural powerlifter and an experienced coach. Over the years,
            he has helped many people achieve their fitness goals, from general members of commercial gyms to well-trained athletes. With certifications in exercise science and nutrition,
            he has all the tools necessary to drive progress.
          </p>
        </div>

        {/* Single horizontal row: Jerry.png, another.png. Add a third by copying one div and setting src="/ThirdImage.png" */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black">
              <Image
                src="/ben.jpg"
                alt="Ben"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-2 text-base text-white/60 font-sans text-center">
              Ben Wang NASM CPT - Head Coach
            </figcaption>
          </figure>

          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black">
              <Image
                src="/Jerry4.png"
                alt="Another"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-2 text-base text-white/60 font-sans text-center">
              Jerry - Performance Consultant
            </figcaption>
          </figure>
          
          {/* Third picture (optional): uncomment and set src to your image path
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black">
            <Image
              src="/ThirdImage.png"
              alt="Third"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          </div>
          */}
        </div>
        <div className="mt-12 space-y-3">
          <h2 className="mb-8 text-3xl sm:text-4xl font-['Times_New_Roman'] [font-variant:small-caps]">Our training philosophy</h2>
          <h2 className="mb-4 text-base font-['Times_New_Roman'] [font-variant:small-caps] sm:text-2xl">HYPERTROPHY AND CARDIO</h2>
          <p className=" text-base text-white/85">
            We focus on both long-term and short-term development. Each program is not only designed to produce 
            significant progress within each mesocycle, but also sets you up for repeated mesocycles of the same program or different training. 
            Too often, a program is written with the intent of delivering a maximal result, oftentimes assuming a high rate of adaptation and recovery. 
            While this may work for the athlete that can only dedicate one "offseason" for the gym, the majority of people will adopt the program as their main source of exercise.
            Therefore a good program must be repeatable, and all the adaptations must be cumulative.
          </p>
        </div>
        <div className="mt-6 space-y-3">
          <p className=" text-base text-white/85">
            We accomplish this through an emphasis on hypertrophy and work capacity at the beginning. The more muscle you can put on, the more potential 
            you have for strength and aesthetic development. When people are not in a specialised phase for strength, Olympic weightlifting, etc, they should be training (or maintaining) for 
            hypertrophy on most of the major muscle groups. Furthermore, they should be performing some amount of cardio, but this is already known. We only wish
            to reinforce the importance of cardio, whether by walking, swimming, elliptical, or cycling, and to perform more than the general health recommendations state, in order to 
            maintain overall health, to reduce recovery time between gym sessions, and improve recovery between sets. 
          </p>
        </div>
        <div className="mt-6 space-y-3">
        <h2 className="mb-4 text-base font-['Times_New_Roman'] [font-variant:small-caps] sm:text-2xl">DELOADS</h2>
          <p className="text-base text-white/85">
             For some of our programs there is a prescribed deload. As the intensity increases, fatigue will too. Too much fatigue may hinder
             a lifter's ability to perform quality reps; various tissues that are underrecovered could alter technique, cause pain, and make sessions
             more difficult. The deload is implemented to reduce volume, thereby reducing fatigue.
             </p>
          <p className="text-base text-white/85">
             For some lifters the deload may not be necessary, and at the end of the program
             they would have achieved the same result regardless. But a deload does not hurt, so each lifter is obligated to follow the program as prescribed. 

          </p>
        </div>
        <div className="mt-6 space-y-3">
        <h2 className="mb-4 text-base font-['Times_New_Roman'] [font-variant:small-caps] sm:text-2xl">AUTO-REGULATION</h2>
        <p className="text-base text-white/85">
            There should be progression from week to week, alike to momentum. We measure the progression by increasing
            the load on the same exercises. Load increase also facilitates continued adaptation, making load management an important factor when 
            programming. If the recommended load increase is too much, then there are several things which can be done. 
            
        </p>
        <p className="text-base text-white/85">
        Say you have to do 80kg on the bench press for five sets of five, having done 70kg last week. 
            The last rep on the first set had a very slow bar velocity - you might estimate RPE ~9.5. Then you would be unable to perform all five sets. It might go 5, 5, 4, 3, 3, 
            and the session would not only be very difficult, hence highly fatiguing, but it would also set you up poorly for your next couple of sessions which will progress beyond that.
        </p>
        <p className="text-base text-white/85">
        One option is to do 75kg or 72.5kg 5x5. The subsequent weeks may have to be adjusted, but the lifter accepts a lower rate of adaptation. Perhaps they respond slower to the bench press.
        Or perhaps they are in a caloric deficit, or in the middle of training for other endeavours. 
        </p>
        <p className="text-base text-white/85">
        Another option is to perform half of the prescribed work, and re-attempt the workout in a few days. Sometimes a lifter is unable to express
        their strength properly due to fatigue. If 80kg felt slow and heavy, stop at rep three, set one. Drop the weight a little, then do half of the sets. This will
        keep the movement greased and maintain technique, while incurring minimal fatigue. This sets the lifter up well for another attempt at the session. 
        </p>
        </div>
        <hr className="my-6 border-t border-white/80" />
        <p className="text-base text-white/85">
        Disclaimer: we specialize in strength and performance development, not Olympic weightlifting technique. 
          While we may incorporate cleans and their variations to develop power, athletes seeking technical coaching in the snatch or clean & jerk would be better served
          by a dedicated weightlifting coach.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
