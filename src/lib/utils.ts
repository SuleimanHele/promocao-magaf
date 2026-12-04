// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { magafContact } from "@/lib/magaf-content";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${magafContact.whatsapp}?text=${encodeURIComponent(message)}`;

export const formatKwanza = (amount: number) =>
  `${new Intl.NumberFormat("de-DE").format(amount)} Kz`;

export const GENERAL_MESSAGE =
  "Olá, MAGAF! Gostaria de saber mais sobre as formações.";