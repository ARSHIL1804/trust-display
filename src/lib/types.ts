import type z from "zod";
import type { ErrorCodes } from "./enums";
import type { createTestimonialSchema } from "./schemas";
import { PlanType } from "@/generated/prisma/enums";


export type UserPayload = {
    userId: string
    email: string
    name: string
    profileURL: string | null,
    planType: PlanType
}

export type PlanFeatures = {
    project?: {
        limit?: number
    },
    testimonial?: {
        limit?: number,
        form: {
            limit?: number
        }
    }
}

export type User = {
    email: string;
    name: string;
    userId: string;
    profileURL: string | null;
    planType: PlanType
}


export type AuthContextType = {
    user: User | null;
    login: (loginData: { email: string; password: string; }) => Promise<void>;
    logout: () => void;
};

export type ProjectContextType = {
    project: ProjectsListItem | null
};

export type APIError = {
    errorcode: ErrorCodes
}

export type ProjectsListItem = {
    id: string;
    name: string;
    url?: string;
}


export type UploadConfig = {
    timestamp: string,
    signature: string,
    apiKey: string,
    cloudName: string,
    folder: string
}

export type TestimonialsListItem = {
    id: string,
    authorName: string,
    authorProfilePic?: string,
    authorTitle?: string,
    authorCompany?: string,
    content: string,
    rating?: number,
    createdAt: string
}


export type CreateTestimonial = z.infer<typeof createTestimonialSchema>;


export type EditTestimonialData = {
    id: string,
    authorName: string,
    authorProfilePic?: string,
    authorTitle?: string,
    authorCompany?: string,
    content: string,
    rating?: number,
    source?: string,
}

export type WidgetListData = {
    id: string,
    name: string,
    image: string,
    component: string
}

export type ExportTestimonialData = {
    id: string,
    authorName: string,
    authorProfilePic?: string,
    authorTitle?: string,
    authorCompany?: string,
    content: string,
    rating?: number,
    source?: string,
}


export type ConfigField<T> = {
    field: T;
    isEditable: boolean;
};

export type EditConfig = {
    isEdiable: boolean;
};
export type ColorConfig = {
    value: string;
    opacity: number;
};


export type ExportConfig = {
    colors: ConfigField<Record<string, {
        label: string;
        value: string;
        opacity: number;
    }>>;
    images: {
        brandLogo: {
            show: boolean,
            url: string
        },
        customerPhoto: ConfigField<{
            show: boolean;
            fallback: {
                type: 'placeholder' | 'initials';
                initialConfig: {
                    color: {
                        label: string;
                        value: string;
                        opacity: number;
                    };
                    backgroundColor: {
                        label: string;
                        value: string;
                        opacity: number;
                    };
                }
            }
        }>;
    }

    removeBranding: ConfigField<boolean>;
};



export type EmbedTestimonialData = {
    id: string,
    authorName: string,
    authorProfilePic?: string,
    authorTitle?: string,
    authorCompany?: string,
    content: string,
    rating?: number,
    source?: string,
}




