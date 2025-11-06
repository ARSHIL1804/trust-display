import type { ExportTestimonialData } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { useExportConfigStore } from "@/stores/exportConfigStore";
import { Quote, Star } from "lucide-react";

export default function Widget2({
  testimonialDetail,
}: {
  testimonialDetail: ExportTestimonialData;
}) {
  const { config } = useExportConfigStore();
  if (!config) return <></>;

  const customerPhoto = config.images.customerPhoto.field;

  return (
    <div
      className="relative flex flex-col p-4  rounded-md max-w-[400px] gap-4"
      style={{
        backgroundColor: `color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent)`,
      }}
    >
      <div className="flex gap-2 items-center">
        {customerPhoto.show && (
          <div className="w-[52px] h-[52px] overflow-hidden  rounded-full">
            {testimonialDetail.authorProfilePic && (
              <img
                src={testimonialDetail.authorProfilePic}
                className="h-full w-full object-fill"
                crossOrigin="anonymous"
              />
            )}
            {!testimonialDetail.authorProfilePic && (
              <>
                {customerPhoto.fallback.type === "placeholder" ? (
                  <img
                    src="/user_placeholder.png"
                    className="h-full w-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div
                    className="h-full w-full flex justify-center items-center "
                    style={{
                      backgroundColor: `color-mix(in oklab, ${customerPhoto.fallback.initialConfig.backgroundColor.value} ${customerPhoto.fallback.initialConfig.backgroundColor.opacity}%, transparent)`,
                      color: `color-mix(in oklab, ${customerPhoto.fallback.initialConfig.color.value} ${customerPhoto.fallback.initialConfig.color.opacity}%, transparent)`,
                    }}
                  >
                    {getInitials(testimonialDetail.authorName)}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        <div className="flex-1 flex justify-between">
          <div className="flex flex-col font-bold justify-center">
            <span
              className="font-semibold text-md leading-[18px]"
              style={{
                color: `color-mix(in oklab, ${config.colors.field["name"].value} ${config.colors.field["name"].opacity}%, transparent)`,
              }}
            >
              {testimonialDetail.authorName}
            </span>
            <span
              className="font-medium text-xs leading-[18px]"
              style={{
                color: `color-mix(in oklab, ${config.colors.field["title"].value} ${config.colors.field["title"].opacity}%, transparent)`,
              }}
            >
              {testimonialDetail.authorTitle}
              {testimonialDetail.authorCompany
                ? `, ${testimonialDetail.authorCompany}`
                : ""}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span
          className="text-sm"
          style={{
            color: `color-mix(in oklab, ${config.colors.field["content"].value} ${config.colors.field["content"].opacity}%, transparent)`,
          }}
        >
          {testimonialDetail.content}
        </span>

        {testimonialDetail.rating && (
          <span className="flex">
            {Array.from({ length: testimonialDetail.rating as number }).map(
              () => (
                <Star
                  size={18}
                  fill={`color-mix(in oklab, ${config.colors.field["rating"].value} ${config.colors.field["rating"].opacity}%, transparent)`}
                  stroke="transparent"
                />
              )
            )}
            {Array.from({
              length: 5 - (testimonialDetail.rating as number),
            }).map(() => (
              <Star
                size={16}
                fill="transparent"
                stroke={`color-mix(in oklab, ${config.colors.field["rating"].value} ${config.colors.field["rating"].opacity}%, transparent)`}
              />
            ))}
          </span>
        )}
      </div>
      <Quote
        size={32}
        className="absolute top-2 right-2"
        stroke={`color-mix(in oklab, ${config.colors.field["primary"].value} ${config.colors.field["primary"].opacity}%, transparent)`}
        strokeWidth={1}
      />
    </div>
  );
}
