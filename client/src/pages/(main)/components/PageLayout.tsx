import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { SidebarClose, SidebarOpen } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function PageLayout() {
  const { toggleSidebar, state } = useSidebar();

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="flex-1 p-2 h-full">
        {/* Main Content */}
        <main className="bg-background rounded-lg h-full shadow-sm flex flex-col">
          <div className="px-4 py-2 w-full border-b-1 flex gap-2 items-center">
            <Button variant="secondary" onClick={toggleSidebar} className="size-10">
              {state === "expanded" ? <SidebarClose /> : <SidebarOpen />}
            </Button>
            <span className="text-sm">Dashboard</span>
          </div>
          <div className="w-full flex-1 px-4 py-2">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
