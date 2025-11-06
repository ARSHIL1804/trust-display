import type { ExportTestimonialData } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { useExportConfigStore } from "@/stores/exportConfigStore";

export default function Widget2({
  testimonialDetail,
}: {
  testimonialDetail: ExportTestimonialData;
}) {
  const { config } = useExportConfigStore();
  if (!config) return <></>;
  const customerPhoto = config.images.customerPhoto.field;

  return (
    <div className="flex flex-col rounded-md h-fit max-w-[300px] relative overflow-hidden">
      {customerPhoto.show && (
        <div className="relative w-full h-[350px]">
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
                  className="h-full w-full flex justify-center items-center text-8xl"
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
          <div
            className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t"
            style={{
              backgroundImage: `linear-gradient(to top, color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent), transparent)`,
            }}
          ></div>
        </div>
      )}

      <div
        className="p-4 flex flex-col flex-1 gap-2"
        style={{
          backgroundColor: `color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent)`,
        }}
      >
        <div className="leading-5 text-sm">
          <span
            style={{
              color: `color-mix(in oklab, ${config.colors.field["content"].value} ${config.colors.field["content"].opacity}%, transparent)`,
            }}
          >
            {testimonialDetail.content}
          </span>
        </div>
        <span className="text-sm self-end font-bold">
          - {testimonialDetail.authorName}
        </span>
      </div>
    </div>
  );
}
