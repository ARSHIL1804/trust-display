import { Button } from "@/components/ui/button";
import type { TestimonialsListItem } from "@/lib/types";
import { communicationProxyService } from "@/services/communication-proxy.service";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import TestimonialListItem from "./components/TestimonialListItem";

export default function Testimonials() {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const { data: testimonialsList } = useQuery<TestimonialsListItem[], Error>({
    queryKey: ["project", "testimonials", projectId],
    queryFn: async () => {
      const testimonials: TestimonialsListItem[] =
        await communicationProxyService.get<TestimonialsListItem[]>({
          url: `projects/testimonials?projectId=${projectId}`,
        });
      return testimonials as TestimonialsListItem[];
    },
    enabled: !!projectId,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className=" text-lg font-semibold">Testimonials</span>
        <Button onClick={() => navigate("add")}>
          <Plus /> <span>Add Testimonial</span>
        </Button>
      </div>
      <div className="flex w-full">
        {testimonialsList?.length === 0 ? (
          <span className="mx-auto text-sm text-muted-foreground">
            No testimonials to display
          </span>
        ) : (
          <div className="w-full grid grid-cols-1 gap-2 md:lg:grid-cols-2">
            {testimonialsList?.map((testimonial, index) => (
              <TestimonialListItem testimonial={testimonial} key={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
