export type ProgramItem = {
  id: number;
  slug: string;
  title: string;
  image: string;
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
      "Integrate with powerlifting, hypertrophy, or hybrid training splits.",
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
    slug: "recomposition-blueprint",
    title: "Body Recomposition Blueprint",
    image: "/ben4.png",
    price: "$50",
    summary: "Two methods to maximize hypertrophy and shed body fat. The ideal guide for long-term training.",
    details: [
      "",
      "",
      "",
    ],
  },
];
