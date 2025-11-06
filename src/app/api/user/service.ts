import { MemberRole } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";

export class UserService {
    public static async getCurrentPlan(userId: string) {
        const currentPlan = await prisma.user.findFirst({
            where: {
                id: userId
            },
            select: {
                id: false,
                planType: true
            }
        });
        return currentPlan
    }

    public static async getProjectsCount(userId: string) {
        const projectsCount = await prisma.project.count({
            where: {
                teamMembers: {
                    some: {
                        userId,
                        role: MemberRole.ADMIN
                    }
                }
            }
        });
        return projectsCount;
    }

    public static async getTestimonials(userId: string) {
        console.log(userId)
    }
}