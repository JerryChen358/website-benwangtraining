export type ProgramItem = {
  id: number;
  slug: string;
  title: string;
  image: string;
  /** When set (2+ URLs), listing + detail show a carousel with a next control. */
  galleryImages?: string[];
  price: string;
  summary: string;
  details: string[];
};

export const PROGRAM_ITEMS: ProgramItem[] = [
  {
    id: 1,
    slug: "wang-squat",
    title: "Wang Squat Program",
    image: "/ben1.png",
    price: "$45 USD",
    summary: "The complete back squat blueprint for any lifter. Contains detailed instructions on everything necessary to progress the squat.",
    details: [
      "8-12 week program with 2-3 sessions per week.",
      "Includes accessory exercises.",
      "Detailed max-out strategy + contingency plan to extend peak.",
      "Integrate into powerlifting, hypertrophy, or hybrid training splits.",
      "Minimal equipment required.",
    ],
  },
  {
    id: 2,
    slug: "wang-deadlift",
    title: "Wang Deadlift Program",
    image: "/ben2.png",
    price: "$45 USD",
    summary: "",
    details: [
      "",
      "",
      "",
    ],
  },
  {
    id: 3,
    slug: "recomp-program",
    title: "General Muscle Building and Fat Loss",
    image: "/Matteo.jpg",
    price: "$35 USD",
    summary: "",
    details: [
      "",
      "",
      "",
    ],
  },
  {
    id: 4,
    slug: "wang-bench",
    title: "Wang Bench Cycle",
    image: "/bench.png",
    price: "$40 USD",
    summary: "Bench program.",
    details: [],
  },
  {
    id: 5,
    slug: "recomposition-blueprint",
    title: "Body Recomposition Blueprint",
    image: "/482.jpg",
    galleryImages: ["/482.jpg", "/479.jpg", "/vlcsnap-2026-05-03-15h52m48s021.png", "/vlcsnap-2026-05-03-16h09m32s804.png"],
    price: "$59 USD",
    summary: "Aesthetics depend on the amount of muscle in relation to bodyfat. This guide outlines two methods to maximize hypertrophy and shed body fat.",
    details: [
      "Ideal for intermediate to advanced lifters or off-season athletes.",
      "Body recomposition techniques based on scientific evidence.",
      "Extra muscle mass allows for conversion into massive lifts.",
    ],
  },
];
