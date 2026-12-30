import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Fechas clave */
export const DATES = {
  firstTalk: new Date('2026-10-23T00:00:00'),
  becameCouple: new Date('2026-12-30T00:00:00'),
} as const
