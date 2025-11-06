
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { FREE_PLAN_EXPORT_LIMIT } from "./constants";

export function omitparams<T extends Record<string, any>>(data: T, params: string[]): Partial<T> {
  if (!data || !Array.isArray(params)) return { ...data };
  const result: Partial<T> = {};
  for (const key in data) {
    if (!params.includes(key)) {
      result[key] = data[key];
    }
  }
  return result;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name: string) {
  const names = name.split(' ');
  let initials = names[0].substring(0, 1).toUpperCase();

  if (names.length > 1) {
    initials += names[names.length - 1].substring(0, 1).toUpperCase();
  }
  return initials;
};


export function getExportLimitPer(used: number){
  if (used <= 0) return 0;
  return (used * 100 ) / FREE_PLAN_EXPORT_LIMIT ;
}