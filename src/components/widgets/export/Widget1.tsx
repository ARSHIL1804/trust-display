import type { ExportTestimonialData } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { useExportConfigStore } from "@/stores/exportConfigStore";
import { Quote, Star } from "lucide-react";

export default function Widget1({
  testimonialDetail,
}: {
  testimonialDetail: ExportTestimonialData;
}) {
  const { config } = useExportConfigStore();
  if (!config) return <></>;

  const customerPhoto = config.images.customerPhoto.field;

  return (
    <div
      className="p-1 flex rounded-lg max-w-[500px] min-h-[200px] shadow-2xl relative"
      style={{
        backgroundColor: `color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent)`,
      }}
    >
      {customerPhoto.show && (
        <div className="grid place-content-center rounded-md overflow-hidden p-1">
          <div className="w-[150px] h-[200px] rounded-sm overflow-hidden shadow-lg">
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
                    className="h-full w-full flex justify-center items-center  text-6xl text-black/60 rounded-sm"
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
        </div>
      )}

      <div className="flex flex-col flex-1 justify-center gap-4 p-4">
        <div className="flex flex-col text-sm font-bold ">
          <span
            className="font-semibold text-lg leading-[18px]"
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
        <div
          className="text-sm"
          style={{
            color: `color-mix(in oklab, ${config.colors.field["content"].value} ${config.colors.field["content"].opacity}%, transparent)`,
          }}
        >
          <span className="">{testimonialDetail.content}</span>
        </div>

        {testimonialDetail.rating && (
          <span className="flex self-end">
            {Array.from({ length: testimonialDetail.rating as number }).map(
              () => (
                <Star
                  size={20}
                  fill={`color-mix(in oklab, ${config.colors.field["rating"].value} ${config.colors.field["rating"].opacity}%, transparent)`}
                  stroke="transparent"
                />
              )
            )}
            {Array.from({
              length: 5 - (testimonialDetail.rating as number),
            }).map(() => (
              <Star
                size={20}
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
