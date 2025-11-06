import prisma from "@/lib/prisma";
import { UserService } from "../user/service";
import { PlanService } from "../plan/service";
import { PlanType } from "@/generated/prisma/enums";

export class ProjectService {
    public static async verifyProjectAccess(userId: string, projectId: string) {
        const project = await prisma.project.findFirst({
            where: {
                OR: [
                    { teamMembers: { some: { userId } } }
                ],
                id: projectId,
            },
        });

        // if (!project) {
        //     throw new Error("Unauthorized to access project");
        // }

        return !!project;
    }


    public static async verifyUserProjectLimit(userId: string) {
        const userCurPlan = await UserService.getCurrentPlan(userId);
        const userProjectsCount = await UserService.getProjectsCount(userId);
        const currPlanProjectLimit = await PlanService.getPlanProjectLimit(userCurPlan?.planType as PlanType);

        if (userProjectsCount + 1 > currPlanProjectLimit) {
            throw "er";
        }
        return { message: 'Project Created' };

    }


    public static async verifyProjectTestimonialLimit(projectId: string, userId: string) {
        const userCurPlan = await UserService.getCurrentPlan(userId);
        const currPlanProjectLimit = await PlanService.getPlanTestimonialLimit(userCurPlan?.planType as PlanType);
        const projectTestimonialCount = await prisma.testimonial.count({
            where: {
                projectId: projectId
            }
        });

        if (projectTestimonialCount + 1 > currPlanProjectLimit) {
            // throw new CustomException(ErrorCodes.TESTIMONIAL_LIMIT_REACHED);
            throw "error"
        }
    }
}

