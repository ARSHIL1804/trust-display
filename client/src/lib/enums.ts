export type Role = 'ADMIN' | 'NORMAL';

export const ErrorCodes = {
  WRONG_CREDENTIALS: 101,
  DUPLICATE_ENTRY: 110,
  DB_ERROR: 110,
} as const;

export type ErrorCodes = typeof ErrorCodes[keyof typeof ErrorCodes];
export const TestimonialType =  {
  TEXT: "TEXT",
  VIDEO: "VIDEO",
}
export type PlanType = 'FREE';