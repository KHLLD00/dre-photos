import { photo } from "@/lib/photos";

export const services = [
  {
    slug: "weddings",
    name: "Weddings & Pre‑wedding",
    line: "Your day in full, from getting ready to the last dance, plus pre-wedding shoots that feel like the two of you.",
    covers: [
      "Pre-wedding shoot at a location you choose",
      "Ceremony and reception coverage",
      "Couple and family portraits on the day",
      "Edited photos ready to share and print",
    ],
    photo: photo("wedding-floral-canopy"),
  },
  {
    slug: "events",
    name: "Events",
    line: "Convocations, birthdays, shows and parties, covered start to finish without getting in the way.",
    covers: [
      "Convocations and graduation ceremonies",
      "Birthdays, launches and private parties",
      "Stage, performance and low-light coverage",
      "Group and guest photos on request",
    ],
    photo: photo("event-fire-performer"),
  },
  {
    slug: "portraits",
    name: "Portraits",
    line: "Studio and on-location portraits with shaped light and a finish that holds up in print.",
    covers: [
      "Studio sessions with controlled lighting",
      "Outdoor and evening portraits",
      "Traditional and cultural attire shoots",
      "Retouched finals for print and profiles",
    ],
    photo: photo("portrait-headwrap-profile"),
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    line: "Fashion, graduation and personal shoots around the city, styled around your story.",
    covers: [
      "Fashion and outfit shoots",
      "Graduation and milestone shoots",
      "Personal brand photos for social media",
      "Locations in and around Bauchi",
    ],
    photo: photo("lifestyle-red-polo"),
  },
  {
    slug: "reels",
    name: "Reels",
    line: "Short vertical films for social media, shot alongside your photos so the story matches.",
    covers: [
      "Vertical video made for Instagram",
      "Add to any photo booking or book on its own",
      "Edited with music and pacing for social",
      "Behind-the-scenes and highlight cuts",
    ],
    photo: photo("lifestyle-floral-gown"),
  },
];

export type Service = (typeof services)[number];
