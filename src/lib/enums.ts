export enum ROLE {
    ADMIN,
    NORMAL
}

export const ErrorCodes  = {
    WRONG_CREDENTIALS : 101,
    DUPLICATE_ENTRY : 102,
    DB_ERROR : 110,
    PLAN_NOT_EXIST : 111,
    PROJECTS_LIMIT_REACHED : 112,
    PROJECTS_NOT_FOUND : 113,
    INVALID_REQUEST : 114,
    TESTIMONIAL_LIMIT_REACHED : 115,
    TESTIMONIAL_NOT_FOUND : 116 
}

export type ErrorCodes = typeof ErrorCodes[keyof typeof ErrorCodes];
export const TestimonialType =  {
  TEXT: "TEXT",
  VIDEO: "VIDEO",
}
export type PlanType = 'FREE';