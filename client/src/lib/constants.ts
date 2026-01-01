import project1 from "@assets/generated_images/painted_space_warrior_miniature.png";
import project2 from "@assets/generated_images/weathered_tank_model.png";
import project3 from "@assets/generated_images/fantasy_orc_warlord.png";

export type ProjectStatus = "planning" | "in-progress" | "completed";

export interface Paint {
  id: string;
  brand: "Citadel" | "Vallejo" | "Army Painter" | "Pro Acryl";
  name: string;
  color: string;
  type: "base" | "layer" | "shade" | "contrast" | "metallic" | "dry";
}

export interface Project {
  id: string;
  title: string;
  modelType: string;
  manufacturer: string;
  status: ProjectStatus;
  startedDate: string;
  lastUpdate: string;
  coverImage: string;
  tags: string[];
  description: string;
  colors: Paint[];
}

export const PAINTS: Paint[] = [
  { id: "1", brand: "Citadel", name: "Mephiston Red", color: "#9A1115", type: "base" },
  { id: "2", brand: "Citadel", name: "Abaddon Black", color: "#231F20", type: "base" },
  { id: "3", brand: "Citadel", name: "Leadbelcher", color: "#888D8F", type: "metallic" },
  { id: "4", brand: "Citadel", name: "Nuln Oil", color: "#111111", type: "shade" },
  { id: "5", brand: "Vallejo", name: "Ultramarine Blue", color: "#1C3F95", type: "base" },
  { id: "6", brand: "Vallejo", name: "Dead White", color: "#FFFFFF", type: "base" },
  { id: "7", brand: "Army Painter", name: "Greenskin", color: "#4B7F32", type: "base" },
  { id: "8", brand: "Pro Acryl", name: "Bright Gold", color: "#D4AF37", type: "metallic" },
  { id: "9", brand: "Citadel", name: "Agrax Earthshade", color: "#453322", type: "shade" },
  { id: "10", brand: "Citadel", name: "Moot Green", color: "#5EA946", type: "layer" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Ultramarines Captain",
    modelType: "Space Marine Captain",
    manufacturer: "Games Workshop",
    status: "in-progress",
    startedDate: "2024-03-15",
    lastUpdate: "2 hours ago",
    coverImage: project1,
    tags: ["OSL", "NMM", "Power Armor"],
    description: "Trying out a new NMM recipe for the gold trim. Using blue OSL from the plasma pistol.",
    colors: [PAINTS[4], PAINTS[1], PAINTS[2], PAINTS[7]]
  },
  {
    id: "2",
    title: "Leman Russ Battle Tank",
    modelType: "Leman Russ",
    manufacturer: "Games Workshop",
    status: "completed",
    startedDate: "2024-02-01",
    lastUpdate: "2024-02-28",
    coverImage: project2,
    tags: ["Weathering", "Chipping", "Vehicles"],
    description: "Heavy weathering experiment using oil washes and hairspray chipping technique.",
    colors: [PAINTS[2], PAINTS[3], PAINTS[8]]
  },
  {
    id: "3",
    title: "Orc Warlord",
    modelType: "Ironjawz Megaboss",
    manufacturer: "Games Workshop",
    status: "planning",
    startedDate: "2024-04-01",
    lastUpdate: "Just now",
    coverImage: project3,
    tags: ["Skin", "Rust", "Textures"],
    description: "Going for a grimdark realistic skin tone rather than cartoon green.",
    colors: [PAINTS[6], PAINTS[9], PAINTS[8]]
  }
];
