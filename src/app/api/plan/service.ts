import { Plan } from "@/generated/prisma/client";
import { PlanType } from "@/generated/prisma/enums";
import { JsonObject, JsonValue } from "@/generated/prisma/internal/prismaNamespace";
import prisma from "@/lib/prisma";

export class PlanService {

    public static async getCurrPlanDetails(planType: PlanType): Promise<Plan> {
        const plan = await prisma.plan.findFirst({
            where: {
                type: planType
            }
        });
        if (!plan) {
            throw "Er"
            // throw new CustomException(ErrorCodes.PLAN_NOT_EXIST)
        }
        return plan;
    }

    public static async getPlanProjectLimit(planType: PlanType): Promise<number> {
        const { features }: { features: JsonValue } = await this.getCurrPlanDetails(planType);
        return ((features as JsonObject).project as JsonObject).limit as number;
    }

    public static async getPlanTestimonialLimit(planType: PlanType): Promise<number> {
        const { features }: { features: JsonValue } = await this.getCurrPlanDetails(planType);
        if (planType === PlanType.FREE) {
            return ((features as JsonObject).testimonial as JsonObject).limit as number;
        }
        return Infinity;
    }

}