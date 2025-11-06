import AvatarWithFallBack from "@/components/AvatarWithFallback";
import { ColorInput } from "@/components/ColorInput";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useProject } from "@/lib/hooks";
import { useExportConfigStore } from "@/stores/exportConfigStore";
import { useRef } from "react";

export default function Design() {
  const {
    config: exportConfig,
    setColor,
    setFallbackType,
    toggleCustormerPhotoPreference,
    setInitialsColor,
    toggleBrandLogoPreference,
    setBrandLogo,
  } = useExportConfigStore();
  const { project } = useProject();
  const projectLogRef = useRef<HTMLInputElement>(null);

  if (!exportConfig) return <>NO EXORT CONFIG FOUND</>;
  const { colors } = exportConfig;
  const brandLogo = exportConfig.images.brandLogo;
  const customerPhoto = exportConfig.images.customerPhoto.field;

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log(event, file);
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setBrandLogo(imageUrl);
    }
  };
  const changeBrandLogo = () => {
    if (projectLogRef.current) {
      projectLogRef.current.click();
    }
  };
  const resetBrandLogo = () => {
    if (projectLogRef.current) {
      setBrandLogo(project?.url as string);
    }
  };
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full flex flex-col gap-2"
      defaultValue="item-1"
    >
      <AccordionItem value="colors" className="bg-secondary rounded-lg">
        <AccordionTrigger className="px-2 py-4">Colors</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance p-2">
          {Object.entries(colors.field).map(([key, feild]) => {
            return (
              <div className="flex flex-col gap-2" key={key}>
                <Label className="text-black/70">{feild.label}</Label>
                <ColorInput
                  colorKey={key}
                  color={feild.value}
                  opacity={feild.opacity}
                  handleColorChange={setColor}
                />
              </div>
            );
          })}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="photos" className="bg-secondary rounded-lg">
        <AccordionTrigger className="px-2 py-4">Photos</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance p-2">
          <div className="flex flex-col gap-2">
            <Label className="text-black/70">Brand Logo</Label>

            <div className="flex items-center gap-2">
              <Switch
                checked={brandLogo.show}
                onCheckedChange={toggleBrandLogoPreference}
              />
              <span className="font-semibold text-black/70">
                Show Brand Logo
              </span>
            </div>

            {brandLogo.show && (
              <div className="flex flex-col gap-2 p-2 rounded-md shadow-xs bg-white">
                <div className="flex justify-center">
                  <img
                    src={(brandLogo.url as string) || (project?.url as string)}
                    className="h-[52px]"
                  />
                </div>
                <Input
                  type="file"
                  className="hidden"
                  ref={projectLogRef}
                  onChange={handleFileChange}
                />
                <div className="flex gap-2 justify-center">
                  <Button onClick={changeBrandLogo}>Upload</Button>
                  <Button onClick={resetBrandLogo} variant="outline">
                    Reset
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-black/70">Customer Photo</Label>
            <div className="flex items-center gap-2">
              <Switch
                checked={customerPhoto.show}
                onCheckedChange={toggleCustormerPhotoPreference}
              />
              <span className="font-semibold text-black/70">
                Show Customer Photo
              </span>
            </div>
            {customerPhoto.show && (
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-black/70">
                    Fallback Avatar
                  </span>
                  <Select
                    value={customerPhoto.fallback.type}
                    onValueChange={(value) =>
                      setFallbackType(value as "placeholder" | "initials")
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select fallback avatar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="initials">Initials</SelectItem>
                        <SelectItem value="placeholder">Placeholder</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                {customerPhoto.fallback.type === "initials" && (
                  <div className="flex flex-col">
                    <div className="flex flex-col gap-2">
                      <Label className="text-black/70">Text Color</Label>
                      <ColorInput
                        colorKey={"color"}
                        color={customerPhoto.fallback.initialConfig.color.value}
                        opacity={
                          customerPhoto.fallback.initialConfig.color.opacity
                        }
                        handleColorChange={(
                          key: string,
                          updatedValue: string | number,
                          isOpacity: boolean
                        ) => {
                          setInitialsColor(
                            key as "color" | "backgroundColor",
                            updatedValue,
                            isOpacity
                          );
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label className="text-black/70">Background Color</Label>
                      <ColorInput
                        colorKey={"backgroundColor"}
                        color={
                          customerPhoto.fallback.initialConfig.backgroundColor
                            .value
                        }
                        opacity={
                          customerPhoto.fallback.initialConfig.backgroundColor
                            .opacity
                        }
                        handleColorChange={(
                          key: string,
                          updatedValue: string | number,
                          isOpacity: boolean
                        ) => {
                          setInitialsColor(
                            key as "color" | "backgroundColor",
                            updatedValue,
                            isOpacity
                          );
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
