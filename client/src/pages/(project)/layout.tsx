import { SidebarProvider } from "@/components/ui/sidebar";
import PageLayout from "./components/PageLayout";
import { ProjectSidebar } from "./components/ProjectSidebar";
import { ProjectProvider } from "@/contexts/ProjectContext";

export const ProjectLayout = () => {
  return (
    <ProjectProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-sidebar">
          <ProjectSidebar />
          <PageLayout />
        </div>
      </SidebarProvider>
    </ProjectProvider>
  );
};
