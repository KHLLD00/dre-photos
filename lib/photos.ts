import type { StaticImageData } from "next/image";
import weddingCanopy from "@/assets/photos/wedding-floral-canopy.jpg";
import convocationPortrait from "@/assets/photos/event-convocation-portrait.jpg";
import convocationProcession from "@/assets/photos/event-convocation-procession.jpg";
import firePerformer from "@/assets/photos/event-fire-performer.jpg";
import bauchiPoster from "@/assets/photos/lifestyle-bauchi-pearl-of-tourism.jpg";
import traditionalAttire from "@/assets/photos/portrait-traditional-attire.jpg";
import headwrapCloseup from "@/assets/photos/portrait-headwrap-closeup.jpg";
import graduationConfetti from "@/assets/photos/lifestyle-graduation-confetti.jpg";
import studioWhiteLace from "@/assets/photos/portrait-studio-white-lace.jpg";
import floralGown from "@/assets/photos/lifestyle-floral-gown.jpg";
import headwrapProfile from "@/assets/photos/portrait-headwrap-profile.jpg";
import redPolo from "@/assets/photos/lifestyle-red-polo.jpg";
import studioBurgundy from "@/assets/photos/portrait-studio-burgundy.jpg";

export type Category = "Weddings" | "Events" | "Portraits" | "Lifestyle";

export type Photo = {
  id: string;
  src: StaticImageData;
  alt: string;
  category: Category;
  focus?: string;
};

export const photos: Photo[] = [
  { id: "wedding-floral-canopy", src: weddingCanopy, category: "Weddings", alt: "Bride and groom sharing a look under a hanging floral canopy at an outdoor wedding", focus: "50% 65%" },
  { id: "portrait-headwrap-closeup", src: headwrapCloseup, category: "Portraits", alt: "Close-up beauty portrait of a woman in a burgundy headwrap and gold earrings", focus: "50% 35%" },
  { id: "event-fire-performer", src: firePerformer, category: "Events", alt: "Fire performer on stage under purple event lighting" },
  { id: "lifestyle-red-polo", src: redPolo, category: "Lifestyle", alt: "Woman in a red polo, black headwrap and cat-eye sunglasses outdoors", focus: "50% 30%" },
  { id: "portrait-traditional-attire", src: traditionalAttire, category: "Portraits", alt: "Man in striped traditional attire holding a staff under string lights", focus: "50% 30%" },
  { id: "event-convocation-procession", src: convocationProcession, category: "Events", alt: "Graduates in blue gowns and white hard hats at a convocation procession", focus: "50% 30%" },
  { id: "lifestyle-floral-gown", src: floralGown, category: "Lifestyle", alt: "Woman in a black and pink floral gown standing before a stone wall and string lights", focus: "50% 30%" },
  { id: "portrait-studio-white-lace", src: studioWhiteLace, category: "Portraits", alt: "Studio portrait of a woman in a white lace dress crouched on a box", focus: "45% 40%" },
  { id: "event-convocation-portrait", src: convocationPortrait, category: "Events", alt: "Graduate in a blue gown and stole seated at a convocation ceremony", focus: "50% 30%" },
  { id: "lifestyle-graduation-confetti", src: graduationConfetti, category: "Lifestyle", alt: "Graduate laughing in falling confetti during a celebration shoot", focus: "50% 25%" },
  { id: "portrait-headwrap-profile", src: headwrapProfile, category: "Portraits", alt: "Portrait of a woman in a headwrap looking back over her shoulder", focus: "50% 25%" },
  { id: "portrait-studio-burgundy", src: studioBurgundy, category: "Portraits", alt: "Studio portrait of a woman in a burgundy slip dress", focus: "50% 25%" },
  { id: "lifestyle-bauchi-pearl-of-tourism", src: bauchiPoster, category: "Lifestyle", alt: "Bauchi skyline at sunset with a hotel tower and hills, titled Pearl of Tourism", focus: "50% 70%" },
];

export function photo(id: string) {
  const found = photos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown photo: ${id}`);
  return found;
}

export function frameNo(id: string) {
  return String(photos.findIndex((p) => p.id === id) + 1).padStart(2, "0") + "A";
}
