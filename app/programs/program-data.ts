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
    slug: "program-one",
    title: "Wang Squat Program",
    image: "/ben1.png",
    price: "$45 🇨🇦",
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
    slug: "program-two",
    title: "Program Two",
    image: "/ben2.png",
    price: "$10",
    summary: "A balanced program with progressive challenges.",
    details: [
      "Builds on core movements with smart progression.",
      "Includes intensity adjustments for different experience levels.",
      "Ideal for building strength and routine at the same time.",
    ],
  },
  {
    id: 3,
    slug: "program-three",
    title: "Program Three",
    image: "/ben3.png",
    price: "$10",
    summary: "A higher-volume track for users ready to level up.",
    details: [
      "More training volume for faster adaptation.",
      "Recovery guidance to support consistent performance.",
      "Created for users looking for a stronger challenge.",
    ],
  },
  {
    id: 4,
    slug: "program-four",
    title: "Program Four",
    image: "/ben4.png",
    price: "$10",
    summary: "An advanced option for sustained long-term results.",
    details: [
      "Advanced split with focused muscle group prioritization.",
      "Performance-oriented structure and milestone tracking.",
      "Best for committed users with prior training experience.",
    ],
  },
];
