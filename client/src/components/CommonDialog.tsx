import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import type React from "react";

export function CommonDialog({
  Component,
  TriggerButton,
}: {
  Component: React.ComponentType;
  TriggerButton: React.ReactNode
}) {
  return (
    <Dialog>
        <DialogTrigger asChild>
          {TriggerButton}
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <Component />
        </DialogContent>
    </Dialog>
  );
}
