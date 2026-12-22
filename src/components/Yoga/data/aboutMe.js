// About Me section content: an intro, the journey as chapters, and
// "Beyond the mat".
//
// Each chapter's `photos` are shown as a cluster: the first is the large
// arch-shaped photo, any others (up to three) small circles around it.
// `alt` describes each photo for screen readers; `position` (optional) is
// the CSS object-position used when a photo is cropped to its shape.

import padmasana from "../../../assets/yoga/asana-padmasana.webp";
import treeBeach from "../../../assets/yoga/asana-vrkasana-2.webp";
import treeWaterfall from "../../../assets/yoga/asana-vrkasana-1.webp";
import crow from "../../../assets/yoga/asana-bakasana-2.webp";
import sideCrow from "../../../assets/yoga/asana-side_crow.webp";
import eightAngle from "../../../assets/yoga/asana-astavakrasana-2.webp";
import graduation200 from "../../../assets/yoga/graduation-200YTT.webp";
import rishikeshMural from "../../../assets/yoga/rishikesh-1.webp";
import rishikeshTemple from "../../../assets/yoga/rishikesh-2.webp";
import aerial01 from "../../../assets/yoga/aerial-01.webp";
import aerial04 from "../../../assets/yoga/aerial-04.webp";
import aerial10 from "../../../assets/yoga/aerial-10.webp";
import graduationAerial from "../../../assets/yoga/graduation-aerial50hrs-1.webp";
import floatingLotus from "../../../assets/yoga/asana-floating_padmanasa-2.webp";
import downwardDog from "../../../assets/yoga/asana-DWD.webp";

export const aboutIntro = {
  greeting: "Namaste, I’m Anastasia.",
  text: "My yoga journey began in 2022, when I first stepped onto the mat hoping to find some relief from anxiety and sadness. What I found was so much more than I expected: not just a physical practice, but a way of life that continues to shape how I move through the world.",
};

export const aboutChapters = [
  {
    title: "Arriving",
    when: "2022",
    text: [
      "Since then, I’ve been practising regularly, exploring different styles of yoga and developing a deeper curiosity about the philosophy and meaning behind the practice.",
    ],
    photos: [
      { src: padmasana, alt: "Anastasia sitting cross-legged on a beach, with the sea behind her" },
    ],
  },
  {
    title: "Deepening",
    when: "January 2026",
    text: [
      "Wanting to deepen my knowledge and practice, I joined a 30-hour Yoga Immersion retreat at The Yoga Factory in Southend.",
    ],
    photos: [
      { src: treeBeach, alt: "Anastasia in tree pose on a beach, hands together above her head" },
    ],
  },
  {
    title: "Balancing",
    when: "April 2026",
    text: [
      "After attending an arm balance workshop, I achieved conscious balance in bakasana. Until then I had only ever found the balance by accident and holding the asana had felt impossible.",
      "That crow became the base for other arm balances and showed me how much fun it can be to play with all the different things the body can do.",
    ],
    photos: [
      { src: crow, alt: "Anastasia balancing in crow pose on a beach as the sun rises over the hills" },
      { src: sideCrow, alt: "Anastasia in side crow pose on the sand, with green hills behind" },
      { src: eightAngle, alt: "Anastasia in eight-angle pose on a beach, with mountains behind" },
    ],
  },
  {
    title: "Sharing",
    when: "Throughout 2026",
    text: [
      "Throughout the year I practised more and more, both asanas and philosophy, with plenty of outdoor yoga sessions along the way. Yoga became something I wanted to understand beyond the asanas, and somewhere in between, I felt the desire to share all of this with others.",
      "So I started planning a journey to India, and my yoga teacher training.",
    ],
    photos: [
      { src: treeWaterfall, alt: "Anastasia standing in front of a waterfall with her arms raised" },
    ],
  },
  {
    title: "Travelling to India",
    when: "November 2026",
    text: [
      "An unexpected change in my work circumstances brought that journey forward, taking me to Rishikesh, where I completed my 200-hour Yoga Teacher Training.",
      "The month I spent there deepened my appreciation for yoga and inspired me to take the next step: helping others discover some of the balance, strength and connection that yoga has brought into my own life.",
    ],
    photos: [
      { src: graduation200, alt: "Anastasia holding her 200-hour Yoga Teacher Training certificate, wearing a flower garland" },
      { src: rishikeshMural, alt: "Anastasia beside a colourful “Rishikesh is an Addiction” mural", position: "20% 50%" },
      { src: rishikeshTemple, alt: "Anastasia in front of a temple hung with marigold garlands in Rishikesh", position: "50% 70%" },
    ],
  },
  {
    title: "Letting go",
    when: "November 2026",
    text: [
      "In Rishikesh I also completed a 50-hour Aerial Yoga training. I’d been going to Trapeze Yoga classes and always enjoyed the freedom I feel on the sling, but I was scared of flips and inversions.",
      "The course was a way both to feel good hanging on the sling and to challenge myself with new movements. It was incredibly rewarding: I overcame my fears and did things on the sling that I had no idea my body could do.",
    ],
    photos: [
      { src: aerial04, alt: "Anastasia stretched out in flight in a purple aerial yoga hammock, smiling" },
      { src: aerial01, alt: "Anastasia sitting in a purple aerial yoga hammock with her arms open" },
      { src: aerial10, alt: "Anastasia hanging upside down in a purple aerial yoga hammock" },
      { src: graduationAerial, alt: "Anastasia holding her 50-hour Aerial Yoga certificate beside a green aerial hammock" },
    ],
  },
  {
    title: "A new chapter",
    when: "Today",
    text: [
      "But my curiosity doesn’t stop there: I keep exploring yoga as a whole, its many styles, philosophy and practices, with a particular interest in how we can find balance through breath, movement and awareness. I feel more motivated than ever to share this beautiful and life-changing practice with others.",
    ],
    photos: [
      { src: floatingLotus, alt: "Anastasia sitting cross-legged on a terrace above misty mountains" },
      { src: downwardDog, alt: "Anastasia in downward-facing dog on the grass in a garden" },
    ],
  },
];

export const beyondTheMat = {
  title: "Beyond the mat",
  lead: "When I’m not on the mat, you’ll probably find me…",
  // One short line each, in the spirit of my Instagram bio. `link`
  // (optional) follows the text after a dot, and `emoji` ends the line.
  items: [
    {
      emoji: "🥾",
      text: "hiking with Life Goats, the outdoor community I co-founded",
      link: { href: "https://www.lifegoats.com/", label: "lifegoats.com" },
    },
    {
      emoji: "🏛️🍃🚗",
      text: "exploring: historical places, nature, road trips",
    },
    {
      emoji: "🎶",
      text: "singing with the Southend Bach Choir",
    },
    {
      emoji: "🌱",
      text: "gardening",
    },
    {
      emoji: "👩‍💻",
      text: "building websites",
      link: { href: "https://www.anastasiaadamoudi.com/", label: "anastasiaadamoudi.com" },
    },
  ],
};
