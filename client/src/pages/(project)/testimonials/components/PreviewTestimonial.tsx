import AvatarWithFallBack from "@/components/AvatarWithFallback";
import { getInitials } from "@/lib/utils";
import parse from "html-react-parser";
import { Star } from "lucide-react";

type PreviewTestimonilaData = {
  authorName: string;
  authorProfilePic?: string;
  content: string;
  rating?: number;
  authorTitle?: string;
  authorCompany?: string;
};
export default function PreviewTestimonial({
  data,
}: {
  data: PreviewTestimonilaData;
}) {
  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="flex flex-col items-center gap-2">
        <AvatarWithFallBack
          url={data.authorProfilePic || ""}
          fallback={getInitials(data.authorName as string).toLocaleUpperCase()}
          size={100}
          fallbackSize={36}
        />
        <div className="flex flex-col">
          <span className="text-sm font-semibold">{data.authorName}</span>
          <span className=" text-xs text-center">
            {data.authorTitle}{data.authorCompany ? `, ${data.authorCompany}`  : ''}
          </span>
          <span className="flex mt-1 justify-center">
            {Array.from({ length: data.rating as number }).map(() => (
              <Star size={16} fill="#f0b100" stroke="white" />
            ))}
          </span>
        </div>
      </div>
      <span className="text-sm break-words text-center px-12">{parse(data.content)} </span>
    </div>
  );
}
