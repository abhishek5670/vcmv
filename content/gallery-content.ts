import type { StaticImageData } from "next/image";
import cakeCutting from "@/public/life/cake-cutting.jpg";
import celebration from "@/public/life/celebration.jpg";
import festivalSelfie from "@/public/life/festival-selfie.jpg";
import festiveOffice from "@/public/life/festive-office.jpg";
import gardenOuting from "@/public/life/garden-outing.jpg";
import officeEvening from "@/public/life/office-evening.jpg";
import officeLights from "@/public/life/office-lights.jpg";
import officePuja from "@/public/life/office-puja.jpg";
import onam from "@/public/life/onam.jpg";
import sportsDay from "@/public/life/sports-day.jpg";
import teamDinner from "@/public/life/team-dinner.jpg";
import teamFestival from "@/public/life/team-festival.jpg";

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

// Web-sized copies of the originals in /public/gallery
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
    id: "office-lights",
    src: officeLights,
    alt: "The V C M V office at night with oil lamps, garlands and coloured lights along the desks",
    caption: "Our office, lit for the festival",
    layout: "col-span-2 aspect-[4/3] md:col-span-5 md:aspect-auto",
    focus: "50% 40%",
  },
  {
    id: "garden-outing",
    src: gardenOuting,
    alt: "Fifteen team members standing arm in arm on a garden lawn, most in maroon team shirts",
    caption: "Team outing",
    layout: "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto",
    focus: "50% 45%",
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
    id: "office-evening",
    src: officeEvening,
    alt: "Rows of workstations in the V C M V office with small lamps along the partitions",
    caption: "Lamps along every desk",
    layout: "col-span-2 aspect-[16/10] md:col-span-4 md:aspect-auto",
    focus: "50% 55%",
  },
];
