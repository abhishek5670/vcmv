import type { StaticImageData } from "next/image";
// team-dinner, celebration, office-lights, office-evening and sports-day are edited versions
// of WhatsApp photos in the same folder (objects removed, cropped or brightened).
import cakeCutting from "@/public/gallery/WhatsApp Image 2026-12-24 at 10.47.39.jpeg";
import celebration from "@/public/gallery/celebration.jpg";
import festivalSelfie from "@/public/gallery/WhatsApp Image 2026-12-24 at 11.01.10.jpeg";
import festiveOffice from "@/public/gallery/IMG-20251021-WA0217~2.jpg";
import gardenOuting from "@/public/gallery/IMG-20251108-WA0227~2.jpg";
import officeEvening from "@/public/gallery/office-evening.jpg";
import officeLights from "@/public/gallery/office-lights.jpg";
import officePuja from "@/public/gallery/WhatsApp Image 2026-12-24 at 10.37.17 (1).jpeg";
import iceCreamBreak from "@/public/gallery/WhatsApp Image 2026-12-27 at 18.59.29.jpeg";
import onam from "@/public/gallery/WhatsApp Image 2026-12-24 at 11.02.18.jpeg";
import sportsDay from "@/public/gallery/sports-day.jpg";
import partners from "@/public/gallery/file_00000000e9a89211b56ced8f7b2e9c7a.png";
import teamDinner from "@/public/gallery/team-dinner.jpg";
import teamFestival from "@/public/gallery/WhatsApp Image 2026-12-24 at 11.15.28.jpeg";

export interface GalleryPhoto {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  /** Position on the gallery grid: two columns on phones, twelve from tablet up. */
  layout: string;
  /** Which part of the photo to keep in view when it is cropped. */
  focus?: string;
}

export const galleryContent = {
  hero: {
    heading: "Life at V C M V.",
    description: "Festivals, team days and ordinary afternoons at our office in Nungambakkam.",
  },
};

// Photos come straight from /public/gallery. To swap one, save the new photo under the same
// file name, or change its file name in the imports above.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "festive-office",
    src: festiveOffice,
    alt: "The three partners and team members in festive clothes in front of a wall decorated with marigold garlands",
    caption: "The partners and team",
    layout: "col-span-2 aspect-[4/3] md:col-span-8 md:row-span-2 md:aspect-auto",
    focus: "50% 62%",
  },
  {
    id: "onam",
    src: onam,
    alt: "Five colleagues in traditional white and gold clothes behind a large flower rangoli",
    caption: "Onam at the office",
    layout: "row-span-2 md:col-span-4 md:row-span-2",
  },
  {
    id: "festival-selfie",
    src: festivalSelfie,
    alt: "Selfie of nine smiling colleagues in festive clothes in front of marigold decorations",
    caption: "Festival selfie",
    layout: "aspect-square md:col-span-4 md:aspect-auto",
    focus: "40% 50%",
  },
  {
    id: "team-festival",
    src: teamFestival,
    alt: "The team gathered between the office desks in festive clothes",
    caption: "The whole team, dressed up",
    layout: "aspect-square md:col-span-4 md:aspect-auto",
    focus: "50% 75%",
  },
  {
    id: "office-puja",
    src: officePuja,
    alt: "A team member holding a lit plate during a puja while colleagues stand in prayer",
    caption: "Puja at the office",
    layout: "aspect-square md:col-span-4 md:aspect-auto",
    focus: "60% 50%",
  },
  {
    id: "cake-cutting",
    src: cakeCutting,
    alt: "Colleagues and children around a table, cutting a chocolate cake",
    caption: "Cake cutting",
    layout: "aspect-square md:col-span-5 md:aspect-auto",
    focus: "50% 55%",
  },
  {
    id: "team-dinner",
    src: teamDinner,
    alt: "More than twenty team members lined up at a restaurant during a team dinner",
    caption: "Team dinner",
    layout: "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto",
    focus: "50% 70%",
  },
  {
    id: "garden-outing",
    src: gardenOuting,
    alt: "Thirteen team members in maroon V C M V shirts standing arm in arm on a garden lawn",
    caption: "Team outing",
    layout: "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto",
    focus: "50% 58%",
  },
  {
    id: "office-lights",
    src: officeLights,
    alt: "The V C M V office at night with oil lamps, garlands and coloured lights along the desks",
    caption: "Our office, lit for the festival",
    layout: "col-span-2 aspect-[4/3] md:col-span-5 md:aspect-auto",
    focus: "50% 40%",
  },
  {
    id: "office-evening",
    src: officeEvening,
    alt: "Rows of workstations in the V C M V office with small lamps along the partitions",
    caption: "Lamps along every desk",
    layout: "col-span-2 aspect-[16/10] md:col-span-5 md:aspect-auto",
    focus: "50% 55%",
  },
  {
    id: "partners",
    src: partners,
    alt: "The three partners sitting together at a restaurant, smiling, arms around each other's shoulders",
    caption: "The three partners",
    layout: "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto",
    focus: "50% 62%",
  },
  {
    id: "sports-day",
    src: sportsDay,
    alt: "Ten team members posing with stumps and a cricket bat on a lawn",
    caption: "Cricket on a team day",
    layout: "aspect-square md:col-span-4 md:aspect-auto",
    focus: "45% 50%",
  },
  {
    id: "celebration",
    src: celebration,
    alt: "Five colleagues in a row, smiling as they lean in with their hands together",
    caption: "Celebrating together",
    layout: "aspect-square md:col-span-4 md:aspect-auto",
    focus: "50% 40%",
  },
  {
    id: "ice-cream-break",
    src: iceCreamBreak,
    alt: "Team members in festive clothes laughing with their hands over their mouths while two colleagues in front hold ice cream cones",
    caption: "Ice cream break",
    layout: "col-span-2 aspect-[4/3] md:col-span-4 md:aspect-auto",
    focus: "0% 60%",
  },
];
