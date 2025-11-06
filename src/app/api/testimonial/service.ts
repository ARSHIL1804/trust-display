import prisma from "@/lib/prisma";
import { ProjectService } from "../projects/service";

export class TestimonialService {
    public static async verifyTestimonialAccess(testimonialId: string, userId: string) {
        if (!testimonialId) {
            // throw new CustomException(ErrorCodes.INVALID_REQUEST);
            throw "vkfnb"
        }
        const project = await prisma.project.findFirst({
            where: {
                testimonials: {
                    some: {
                        id: testimonialId
                    }
                }
            },
        });

        if (!project) {
            // throw new CustomException(ErrorCodes.PROJECTS_NOT_FOUND);
            throw "HGRNG"
        }

        await ProjectService.verifyProjectAccess(project.id, userId);
        return project.id
    }

}