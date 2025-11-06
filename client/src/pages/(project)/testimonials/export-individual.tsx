import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, LayoutTemplate, PaintbrushVertical } from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import WidgetSelection from "./components/WidgetSelection";
import React, { Suspense, useEffect, useState } from "react";
import widgets from "@/lib/export-individual.json";
import type { ExportTestimonialData } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { communicationProxyService } from "@/services/communication-proxy.service";
import Design from "./components/Design";
import { useExportConfigStore } from "@/stores/exportConfigStore";
import domtoimage from "dom-to-image";
import { useProject } from "@/lib/hooks";
import { Progress } from "@/components/ui/progress";
import { getExportLimitPer } from "@/lib/utils";
import { FREE_PLAN_EXPORT_LIMIT } from "@/lib/constants";

type WidgetProps = {
  testimonialDetail: ExportTestimonialData;
};

const WidgetMap: Record<
  string,
  () => Promise<{ default: React.FC<WidgetProps> }>
> = {
  "7613c21a-7d15-4209-9bc8-cba176d4cd92": () =>
    import("@/components/widgets/export/Widget1"),
  "15d2dbc2-1aa9-4df7-b766-47da7ba9b5eb": () =>
    import("@/components/widgets/export/Widget2"),
  "898819b7-cd2c-4460-8017-b74e95fd1e9f": () =>
    import("@/components/widgets/export/Widget3"),
  "898819b7-cd2c-4460-8017-b74e95fd4e9f": () =>
    import("@/components/widgets/export/Widget4"),
  "898819b7-cd2c-4460-8014-b74e95fd4e9f": () =>
    import("@/components/widgets/export/Widget5"),
  "898819b7-cd2c-4460-8012-b74e95fd4e9f": () =>
    import("@/components/widgets/export/Widget6"),
};

export default function ExportIndividual() {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [searchParams] = useSearchParams();
  const testimonialId = searchParams.get("testimonialId");
  const [currentWidgetId, setCurrentWidget] = useState(
    widgets["7613c21a-7d15-4209-9bc8-cba176d4cd92"].id
  );

  const { config } = useExportConfigStore();
  const { loading, error, fetchExportConfig } = useExportConfigStore();
  const captureRef = React.useRef<HTMLDivElement>(null);

  const usedExport = 2;

  const [CurrWidgetComp, setCurWidgetComp] = useState<React.LazyExoticComponent<
    React.FC<WidgetProps>
  > | null>(null);

  const { project } = useProject();
  const { data: testimonialData } = useQuery<ExportTestimonialData, Error>({
    queryKey: ["testimonial-export", testimonialId],
    queryFn: async () => {
      const testimonialData: ExportTestimonialData =
        await communicationProxyService.get<ExportTestimonialData>({
          url: `projects/testimonials/${testimonialId}?projectId=${projectId}`,
        });
      console.log("HELLO ", testimonialData);
      return testimonialData;
    },
    enabled: !!projectId && !!testimonialId,
    retry: false,
    refetchOnMount: "always",
    staleTime: 0,
    gcTime: 0,
    placeholderData: undefined,
  });

  const handleWidgetClick = () => {
    const loader = WidgetMap[currentWidgetId];
    if (!loader) {
      console.error(`No widget found for: ${currentWidgetId}`);
      return;
    }
    const LazyComp = React.lazy(loader);
    setCurWidgetComp(() => LazyComp);
  };

  const handleDownload = async () => {
    if (!captureRef.current) return;
    const scale = 1;
    console.log(
      captureRef.current.clientWidth,
      captureRef.current.clientHeight
    );
    const dataUrl = await domtoimage.toJpeg(captureRef.current, {
      width: captureRef.current.clientWidth * scale,
      height: captureRef.current.clientHeight * scale,
      style: {
        transform: "scale(" + scale + ")",
        transformOrigin: "top left",
      },
    });
    const link = document.createElement("a");
    link.download = "downloaded-image.jpeg";
    link.href = dataUrl;
    link.click();
  };

  useEffect(() => {
    handleWidgetClick();
  }, [currentWidgetId]);

  useEffect(() => {
    fetchExportConfig();
  }, []);

  useEffect(() => {
    handleDownload();
  }, [config]);

  if (loading || !config) return <></>;

  if (error) return <>Getting Errors</>;

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex gap-2 items-center">
        <Button
          variant="secondary"
          className="gap-2 size-10"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft />
        </Button>
        <span className="font-bold">Export Testimonial</span>
      </div>
      <div className="flex gap-2 flex-1">
        <div className="flex flex-col gap-4 justify-between">
          <Card className="w-[350px] p-2 flex-1">
            <Tabs defaultValue="widget" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="widget">
                  <LayoutTemplate /> Widget
                </TabsTrigger>
                <TabsTrigger value="design">
                  <PaintbrushVertical /> Design
                </TabsTrigger>
              </TabsList>
              <TabsContent value="widget">
                <WidgetSelection
                  currentWidgetId={currentWidgetId}
                  setCurrentWidget={setCurrentWidget}
                />
              </TabsContent>
              <TabsContent value="design">
                <Design />
              </TabsContent>
            </Tabs>
          </Card>
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-xs place-self-end text-muted-foreground">
                Monthly usage: {usedExport} of {FREE_PLAN_EXPORT_LIMIT} used
              </span>
              <Progress value={getExportLimitPer(usedExport)} />
            </div>
            <Button className="w-full" onClick={handleDownload}>
              Download
            </Button>
          </div>
        </div>
        <Card className="flex-1 h-full flex justify-center items-center bg-secondary shadow-2xl hyphens-auto">
          {CurrWidgetComp && (
            <Suspense fallback={<div>Loading widget...</div>}>
              {testimonialData && (
                <div className="relative">
                  <span
                    id="preview-tag"
                    className="absolute top-0 left-0 w-full h-full text-[#3d3d3d] text-center font-bold text-9xl flex justify-center items-center -rotate-45 opacity-35 z-999"
                  >
                    PREVIEW
                  </span>
                  <div
                    ref={captureRef}
                    className="p-12 flex flex-col items-center justify-center gap-6"
                    style={{
                      backgroundColor: `color-mix(in oklab, ${config.colors.field["background"].value} ${config.colors.field["background"].opacity}%, transparent)`,
                      width: "550px",
                      minHeight: "550px",
                    }}
                  >
                    {/* <span className="text-4xl font-semibold">
                      WHAT OUR CLIENT SAY
                    </span> */}
                    {config.images.brandLogo.show && (
                      <div className="w-full flex justify-end">
                        <img
                          src={
                            (config.images.brandLogo.url as string) ||
                            (project?.url as string)
                          }
                          className="h-[52px]"
                        />
                      </div>
                    )}
                    <CurrWidgetComp testimonialDetail={testimonialData} />
                  </div>
                </div>
              )}
            </Suspense>
          )}
        </Card>
      </div>
    </div>
  );
}
