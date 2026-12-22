// The yoga subsite's sections, in page order. `id` is the section's anchor
// (/breathe-move-fly#qualifications), `title` the menu label and `heading`
// the section's own title.
export const yogaNavLinks = [
  {
    id: "about-me",
    title: "About me",
    heading: "About Me",
  },
  {
    id: "teaching-approach",
    title: "Teaching approach",
    heading: "Teaching Approach",
  },
  {
    id: "qualifications",
    title: "Qualifications",
    heading: "Qualifications",
  },
  {
    id: "upcoming",
    title: "Upcoming",
    heading: "Upcoming Classes & Events",
  },
  {
    id: "contact",
    title: "Get in touch",
    heading: "Get in Touch",
  },
];

export const yogaStyles = ["Hatha", "Vinyasa", "Ashtanga", "Aerial Yoga"];

// Teaching Approach section: an intro, then one card per principle.
export const teachingApproachIntro =
  "My years as a professional carer taught me how much it matters that everyone feels included, in movement as much as anywhere else. That belief is at the heart of how I teach.";

export const teachingPrinciples = [
  {
    title: "Welcoming to every level",
    text: "Yoga should feel welcoming and accessible, whether you’re stepping onto the mat for the first time or have practised for years. Whatever your age, ability or experience, there is always a way for you to take part.",
  },
  {
    title: "At your own pace",
    text: "I encourage you to explore movement at your own pace, listening to your body rather than keeping up with anyone else. Some days you may want to go further, other days to rest, and both are part of the practice.",
  },
  {
    title: "Breath, mindful movement and challenge",
    text: "The breath guides every movement, and we breathe and move to prepare both body and mind for stillness. Each practice finds a balance between breath, mindful movement and physical challenge, so that challenge never comes at the cost of awareness.",
  },
  {
    title: "A supportive space",
    text: "I create a supportive environment where you can feel comfortable exploring your practice. Follow the movements that feel right for your own body, and I’ll help with alignment and modifications whenever you need them. There’s no right or wrong, only ways we can explore together to find what works best for you. After all, the Yoga Sutras describe asana as steady and comfortable: sthira sukham asanam.",
  },
];

// Upcoming section: one entry per class, course or event, shown in order.
// `start`/`end` are ISO dates (YYYY-MM-DD) for the <time> elements, and
// `startLabel`/`endLabel` how they read on the page. Each paragraph of
// `description` is a separate string.
export const upcomingEvents = [
  {
    title: "Hatha Yoga: Balancing Breath and Movement",
    venue: "The Yoga Factory",
    venueUrl: "https://www.yoga-factory.co.uk/",
    schedule: "Mondays 7:30am",
    start: "2027-01-04",
    startLabel: "4 January",
    end: "2027-02-01",
    endLabel: "1 February 2027",
    tags: ["Beginner-friendly", "Open to all levels"],
    description: [
      "Discover the foundations of Hatha yoga through a mindful practice that brings together body, breath and mind.",
      "Rooted in the traditional principles of Hatha yoga, this class explores the balance between opposing yet complementary energies: the Sun and the Moon, strength and softness, movement and stillness. Through the connection of breath and asana, we’ll explore how moving with awareness can help us cultivate balance, stability and a deeper connection with ourselves.",
      "Expect a mindful yet engaging practice where we’ll break down postures, explore alignment and build a strong foundation, while discovering how the breath can guide and transform the way we move. Along the way, we’ll also introduce elements of yogic philosophy, pranayama (breathwork), bandhas and mudras.",
      "Beginner-friendly and open to all levels, this is an opportunity to slow down, explore, learn and reconnect. There’s no need to be flexible or have previous yoga experience. Come as you are, move at your own pace and discover the balance between effort and ease.",
    ],
    bookingUrl:
      "https://momence.com/The-Yoga-Factory/Balancing-Breath-and-Movement---Teacher-Development-Class/148418626",
  },
];

export const yogaQualifications = [
  "200 hours Hatha, Vinyasa, Ashtanga",
  "50 hours Aerial Yoga",
];

export const yogaEmail = "anastasiaadamoudi@gmail.com";

// Shown in the footer, next to the email link.
export const yogaInstagramUrl = "https://www.instagram.com/cosmicwanderer.m31/";
