import lastLight from "../assets/project-last-light.svg";
import afterHours from "../assets/project-after-hours.svg";
import softFocus from "../assets/project-soft-focus.svg";
import onRepeat from "../assets/project-on-repeat.svg";
import parallel from "../assets/project-parallel.svg";
import objectStudy from "../assets/project-object-study.svg";

// These concept entries and their artwork are local placeholders. Add a real MP4
// to videoUrl and replace the thumbnail when you have approved work to feature.
export const projects = [
  {
    id: "last-light",
    title: "AFTER THE LAST LIGHT",
    category: "CINEMATIC",
    categoryLabel: "CINEMATIC EDIT",
    description: "A quiet study of distance, dusk and the long way home.",
    year: "SAMPLE",
    thumbnail: lastLight,
    videoUrl: "",
    featured: true,
    shape: "wide",
  },
  {
    id: "after-hours",
    title: "AFTER HOURS",
    category: "GAMING",
    categoryLabel: "GAMING MONTAGE",
    description: "Precision cuts meet a pulse built for the final round.",
    year: "SAMPLE",
    thumbnail: afterHours,
    videoUrl: "",
    featured: true,
    shape: "tall",
  },
  {
    id: "soft-focus",
    title: "SOFT FOCUS",
    category: "COMMERCIAL",
    categoryLabel: "COMMERCIAL STUDY",
    description: "An object, a little atmosphere, and room to breathe.",
    year: "SAMPLE",
    thumbnail: softFocus,
    videoUrl: "",
    featured: true,
    shape: "tall",
  },
  {
    id: "on-repeat",
    title: "ON REPEAT",
    category: "REELS",
    categoryLabel: "REELS & SHORTS",
    description: "A fast, bright loop designed to earn one more replay.",
    year: "SAMPLE",
    thumbnail: onRepeat,
    videoUrl: "",
    featured: true,
    shape: "wide",
  },
  {
    id: "parallel",
    title: "PARALLEL / 01",
    category: "MOTION GRAPHICS",
    categoryLabel: "MOTION GRAPHICS",
    description: "Type, space and movement in a compact visual experiment.",
    year: "SAMPLE",
    thumbnail: parallel,
    videoUrl: "",
    featured: false,
    shape: "square",
  },
  {
    id: "object-study",
    title: "OBJECT STUDY",
    category: "COMMERCIAL",
    categoryLabel: "COLOR & COMMERCIAL",
    description: "Color, texture and light make a small thing feel considered.",
    year: "SAMPLE",
    thumbnail: objectStudy,
    videoUrl: "",
    featured: false,
    shape: "square",
  },
];
