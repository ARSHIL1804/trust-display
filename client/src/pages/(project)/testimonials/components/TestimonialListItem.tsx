import AvatarWithFallBack from "@/components/AvatarWithFallback";
import type { TestimonialsListItem } from "@/lib/types";
import { EllipsisVertical, Star } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NavLink } from "react-router-dom";
import { getInitials } from "@/lib/utils";

export default function TestimonialListItem({
  testimonial,
}: {
  testimonial: TestimonialsListItem;
}) {
  return (
    <div className="flex bg-white shadow-2xl rounded-lg relative pr-10">
      <div className="flex flex-col justify-center items-center gap-2 p-4 w-[30%] max-w-[120px]">
        <AvatarWithFallBack
          url={testimonial.authorProfilePic || ""}
          fallback={getInitials(
            testimonial.authorName as string
          ).toLocaleUpperCase()}
          size={80}
          fallbackSize={36}
        />
        <span className="text-center font-semibold leading-none">
          {testimonial.authorName}
        </span>
        <span className="text-xs text-center text-muted-foreground font-semibold">
          {testimonial.authorTitle}
          {testimonial.authorCompany ? `, ${testimonial.authorCompany}` : ""}
        </span>
      </div>
      <div className="border-1 h-full"></div>
      <div className="flex flex-col gap-2 p-4 justify-between flex-1">
        <div>
          <span className="break-words break-all">{testimonial.content}</span>
          {testimonial.rating && (
            <span className="flex mt-1">
              {Array.from({ length: testimonial.rating as number }).map(() => (
                <Star size={32} fill="#f0b100" stroke="white" />
              ))}
              {Array.from({ length: 5 - (testimonial.rating as number) }).map(
                () => (
                  <Star size={32} fill="#e5e7eb" stroke="white" />
                )
              )}
            </span>
          )}
        </div>
        <div>
          <span className="text-sm text-muted-foreground">
            {formatDistanceToNow(testimonial.createdAt)} ago
          </span>
        </div>
      </div>
      <div className="absolute right-2 top-3">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <EllipsisVertical size={20} />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <NavLink to={`edit?testimonialId=${testimonial.id}`}>
                Edit Testimonial
              </NavLink>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <NavLink to={`export?testimonialId=${testimonial.id}`}>
                Export Testimonial
              </NavLink>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
