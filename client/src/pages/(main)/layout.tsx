import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/pages/(main)/components/AppSidebar";
import PageLayout from "./components/PageLayout";

export const AppLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-sidebar">
        <AppSidebar />
        <PageLayout />
      </div>
    </SidebarProvider>
  );
};
