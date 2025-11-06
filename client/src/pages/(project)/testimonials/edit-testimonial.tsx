import React from "react";
import TestimonialForm from "./components/TestimonialForm";
import { ArrowLeft, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { communicationProxyService } from "@/services/communication-proxy.service";
import type { EditTestimonialData } from "@/lib/types";

export default function EditTestimonial() {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [searchParams] = useSearchParams();
  const testimonialId = searchParams.get("testimonialId");

  const {
    data: testimonialData,
    isLoading,
    isError,
  } = useQuery<EditTestimonialData, Error>({
    queryKey: ["testimonial", testimonialId],
    queryFn: async () => {
      const testimonialData: EditTestimonialData =
        await communicationProxyService.get<EditTestimonialData>({
          url: `projects/testimonials/${testimonialId}?projectId=${projectId}`,
        });
      console.log("HELLO ", testimonialData);
      return testimonialData;
    },
    retry: false,
    refetchOnMount: "always",
    staleTime: 0, 
    gcTime: 0,
    placeholderData: undefined,
  });

  console.log(testimonialData);

  return (
    <div className="flex flex-col gap-2">
      <Card className="p-4">
        <div className="flex gap-2 items-center">
          <Button
            variant="secondary"
            className="gap-2 size-10"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft />
          </Button>
          <span className="font-bold">Edit Testimonail</span>
        </div>
        <div className="pl-12">
          {isLoading && (
            <span>
              <Loader />
            </span>
          )}
          {isError && <span>Testimonial not found</span>}
          {!isLoading && (
            <TestimonialForm
              isEditMode={true}
              testimonialData={testimonialData}
            />
          )}
        </div>
      </Card>
    </div>
  );
}
