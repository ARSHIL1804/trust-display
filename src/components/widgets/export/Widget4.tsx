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
      className="flex flex-col rounded-md max-w-[250px] min-h-[300px] justify-center gap-2 p-4 relative"
      style={{
        backgroundColor: `color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent)`,
      }}
    >
      <div className="flex flex-col justify-center items-center gap-2">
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
                    className="h-full w-full flex justify-center items-center"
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

        <div className="flex flex-col justify-center">
          <span
            className="font-semibold"
            style={{
              color: `color-mix(in oklab, ${config.colors.field["name"].value} ${config.colors.field["name"].opacity}%, transparent)`,
            }}
          >
            {testimonialDetail.authorName}
          </span>
          <span
            className="font-medium text-xs text-center"
            style={{
              color: `color-mix(in oklab, ${config.colors.field["title"].value} ${config.colors.field["title"].opacity}%, transparent)`,
            }}
          >
            {testimonialDetail.authorTitle}
            {testimonialDetail.authorCompany
              ? `, ${testimonialDetail.authorCompany}`
              : ""}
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
      </div>
      <div className="flex items-center justify-center break-words text-center mt-2 leading-5 text-sm">
        <span
          style={{
            color: `color-mix(in oklab, ${config.colors.field["content"].value} ${config.colors.field["content"].opacity}%, transparent)`,
          }}
        >
          {testimonialDetail.content}
        </span>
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
