// src/lib/icons.ts
import {
  BadgeCheck,
  BookOpenText,
  BrainCircuit,
  Check,
  Megaphone,
  Play,
  ShoppingCart,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { CourseDetail } from "@/lib/magaf-content";

export const courseIcons: Record<CourseDetail["id"], LucideIcon> = {
  "marketing-digital": Megaphone,
  "trafego-pago": TrendingUp,
  importacao: ShoppingCart,
  "inteligencia-artificial": BrainCircuit,
};

export const benefitIcons = [
  BadgeCheck,
  BookOpenText,
  Play,
  Check,
  TrendingUp,
] as const;