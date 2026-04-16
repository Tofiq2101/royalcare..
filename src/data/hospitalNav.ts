import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Baby,
  Bone,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  Scan,
  Stethoscope,
  Syringe,
} from "lucide-react";

export type NavItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const hospitalNavItems: NavItem[] = [
  {
    title: "Təcili yardım",
    description: "24/7 qəbul və monitorinq",
    icon: Activity,
  },
  {
    title: "Kardiologiya",
    description: "Ürək-damar müayinə və müalicə",
    icon: HeartPulse,
  },
  {
    title: "Cərrahiyyə",
    description: "Planlı və minimal invaziv əməliyyatlar",
    icon: Syringe,
  },
  {
    title: "Pediatriya",
    description: "Uşaq sağlamlığı və peyvənd",
    icon: Baby,
  },
  {
    title: "Laboratoriya",
    description: "Geniş analiz spektri",
    icon: FlaskConical,
  },
  {
    title: "Radiologiya",
    description: "MRI, KT, USM",
    icon: Scan,
  },
  {
    title: "Travmatologiya",
    description: "Sınıq və bərpa",
    icon: Bone,
  },
  {
    title: "Terapiya",
    description: "Ümumi müayinə və müalicə",
    icon: Stethoscope,
  },
  {
    title: "Eczanə",
    description: "Rezept və məsləhət",
    icon: Pill,
  },
  {
    title: "Patologiya",
    description: "Dəqiq diaqnostika",
    icon: Microscope,
  },
];
