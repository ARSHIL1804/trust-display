import React from "react";
import TestimonialForm from "./components/TestimonialForm";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

export default function AddTestimonials() {
  const navigate = useNavigate();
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
          <span className="font-bold">Add Testimonail</span>
        </div>
        <div className="pl-12">
          <TestimonialForm />
        </div>
      </Card>
    </div>
  );
}
