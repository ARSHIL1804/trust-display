import type { EmbedTestimonialData } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { Quote, Star } from "lucide-react";
import React from "react";

const config = {
  colors: {
    field: {
      primary: {
        label: "Primary Color",
        value: "#171717",
        opacity: 100,
      },
      background: {
        label: "Background Color",
        value: "#fee685",
        opacity: 100,
      },
      cardBackground: {
        label: "Card Background Color",
        value: "#ffffff",
        opacity: 100,
      },
      name: {
        label: "Client Name Color",
        value: "#374151",
        opacity: 100,
      },
      title: {
        label: "Client Title Color",
        value: "#374151",
        opacity: 100,
      },
      content: {
        label: "Content Color",
        value: "#3d3d3d",
        opacity: 100,
      },
      rating: {
        label: "Rating Color",
        value: "#FDCC0D",
        opacity: 100,
      },
    },
    isEditable: true,
  },
  images: {
    brandLogo: {
      show: true,
      url: "",
    },
    customerPhoto: {
      field: {
        show: true,
        fallback: {
          type: "initials",
          initialConfig: {
            color: {
              label: "Text Color",
              value: "#2c8c55",
              opacity: 100,
            },
            backgroundColor: {
              label: "Background Color",
              value: "#c9eed9",
              opacity: 100,
            },
          },
        },
      },
      isEditable: true,
    },
  },
  removeBranding: {
    field: false,
    isEditable: true,
  },
};

export default function Slider({
  testimonials,
}: {
  testimonials: EmbedTestimonialData[];
}) {
  return (
    <div>
      <div>
        {testimonials.map((testimonialDetails, index) => {
          return (
            <div
              className="flex flex-col rounded-md max-w-[250px] min-h-[300px] justify-center gap-2 p-4 relative"
              style={{
                backgroundColor: `color-mix(in oklab, ${config.colors.field["cardBackground"].value} ${config.colors.field["cardBackground"].opacity}%, transparent)`,
              }}
              key={index}
            >
              <div className="flex flex-col justify-center items-center gap-2">
                {config.images.customerPhoto.field.show && (
                  <div className="w-[52px] h-[52px] overflow-hidden  rounded-full">
                    {testimonialDetails.authorProfilePic && (
                      <img
                        src={testimonialDetails.authorProfilePic}
                        className="h-full w-full object-fill"
                        crossOrigin="anonymous"
                      />
                    )}
                    {!testimonialDetails.authorProfilePic && (
                      <>
                        {config.images.customerPhoto.field.fallback.type ===
                        "placeholder" ? (
                          <img
                            src="/user_placeholder.png"
                            className="h-full w-full object-cover"
                            crossOrigin="anonymous"
                          />
                        ) : (
                          <div
                            className="h-full w-full flex justify-center items-center"
                            style={{
                              backgroundColor: `color-mix(in oklab, ${config.images.customerPhoto.field.fallback.initialConfig.backgroundColor.value} ${config.images.customerPhoto.field.fallback.initialConfig.backgroundColor.opacity}%, transparent)`,
                              color: `color-mix(in oklab, ${config.images.customerPhoto.field.fallback.initialConfig.color.value} ${config.images.customerPhoto.field.fallback.initialConfig.color.opacity}%, transparent)`,
                            }}
                          >
                            {getInitials(testimonialDetails.authorName)}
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
                    {testimonialDetails.authorName}
                  </span>
                  <span
                    className="font-medium text-xs text-center"
                    style={{
                      color: `color-mix(in oklab, ${config.colors.field["title"].value} ${config.colors.field["title"].opacity}%, transparent)`,
                    }}
                  >
                    {testimonialDetails.authorTitle}
                    {testimonialDetails.authorCompany
                      ? `, ${testimonialDetails.authorCompany}`
                      : ""}
                  </span>
                  {testimonialDetails.rating && (
                    <span className="flex">
                      {Array.from({
                        length: testimonialDetails.rating as number,
                      }).map(() => (
                        <Star
                          size={18}
                          fill={`color-mix(in oklab, ${config.colors.field["rating"].value} ${config.colors.field["rating"].opacity}%, transparent)`}
                          stroke="transparent"
                        />
                      ))}
                      {Array.from({
                        length: 5 - (testimonialDetails.rating as number),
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
                  {testimonialDetails.content}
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
        })}
      </div>
    </div>
  );
}
