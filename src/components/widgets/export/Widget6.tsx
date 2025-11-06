import type { ExportTestimonialData } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { Star } from "lucide-react";

export default function Widget6({
  testimonialDetail,
}: {
  testimonialDetail: ExportTestimonialData;
}) {
  return (
    <div className="flex flex-col p-2 bg-white rounded-md max-w-[400px] gap-2">
      <div className="text-[#3D3D3D] leading-5 text-sm">
        <span className="font-semibold">‶{testimonialDetail.content}″</span>
      </div>
      <div className="flex gap-2 mt-4">
        <div className="w-[64px] h-[64px]  border-2  rounded-full border-gray-500 p-1">
          <div className="w-full h-full bg-transparent border-gray-500  rounded-full overflow-hidden ">
            {testimonialDetail.authorProfilePic && (
              <img
                src={testimonialDetail.authorProfilePic}
                className="h-full w-full object-fill"
                crossOrigin="anonymous"
              />
            )}
            {!testimonialDetail.authorProfilePic && (
              <div className="h-full w-full flex justify-center items-center text-black text-xl bg-green-500/60">
                {getInitials(testimonialDetail.authorName)}
              </div>
            )}
          </div>
        </div>
        <div className="flex-1 flex justify-between">
          <div className="flex flex-col text-sm text-[#3D3D3D] font-bold justify-center">
            <span className="font-semibold">
              {testimonialDetail.authorName}
            </span>
            <span className="opacity-70 font-medium text-xs">
              {testimonialDetail.authorTitle}
              {testimonialDetail.authorCompany
                ? `, ${testimonialDetail.authorCompany}`
                : ""}
            </span>
          </div>
          {testimonialDetail.rating && (
            <span className="flex self-center">
              {Array.from({ length: testimonialDetail.rating as number }).map(
                () => (
                  <Star size={20} fill="#f0b100" stroke="white" />
                )
              )}
              {Array.from({
                length: 5 - (testimonialDetail.rating as number),
              }).map(() => (
                <Star size={20} fill="#e5e7eb" stroke="white" />
              ))}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
