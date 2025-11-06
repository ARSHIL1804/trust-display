import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Forms() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className=" text-lg font-semibold">Forms</span>
        <Button>
          <Plus /> <span>Create Form</span>
        </Button>
      </div>
      <div className="flex">
        <span className="mx-auto text-sm text-muted-foreground">
          No forms to display
        </span>
      </div>
    </div>
  );
}
