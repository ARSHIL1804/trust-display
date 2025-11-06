import { Home, Plus, User as UserIcon } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { communicationProxyService } from "@/services/communication-proxy.service";
import { useQuery } from "@tanstack/react-query";
import type { ProjectsListItem } from "@/lib/types";
import { CreateProject } from "./CreateProject";
import { CommonDialog } from "@/components/CommonDialog";
import AvatarWithFallBack from "@/components/AvatarWithFallback";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AccountDetails from "./AccountDetails";

const menuItems = [
  { title: "Dashboard", url: "/app/dashboard", icon: Home },
  // { title: "Testimonials", url: "testimonials", icon: Users },
  // { title: "Collect Form", url: "forms", icon: Settings },
  // { title: "API & Embeds", url: "api", icon: Link },
  // { title: "Social Integrations", url: "social", icon: Bell },
  { title: "Account Settings", url: "/app/settings", icon: UserIcon },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const location = useLocation();

  let projectList: ProjectsListItem[] = [];
  const { data: projectListRes } = useQuery<ProjectsListItem[], Error>({
    queryKey: ["project", "sidebar", "list"],
    queryFn: async () => {
      const projects: ProjectsListItem[] = await communicationProxyService.get<
        ProjectsListItem[]
      >({
        url: "projects",
      });
      console.log(projects);
      return projects as ProjectsListItem[];
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  if (projectListRes) {
    projectList = projectListRes;
  }

  let canCreateNewProject: boolean = false;

  const { data: canCreateNewProjectRes } = useQuery<boolean, Error>({
    queryKey: ["can-create-project"],
    queryFn: async () => {
      const { canUserCreateProject }: { canUserCreateProject: boolean } =
        await communicationProxyService.get<{ canUserCreateProject: boolean }>({
          url: "projects/can-user-create-project",
        });
      console.log("HELLO " + canUserCreateProject);
      return canUserCreateProject;
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  if (canCreateNewProjectRes) {
    canCreateNewProject = canCreateNewProjectRes;
  }
  return (
    <Sidebar
      className={`${
        isCollapsed ? "w-14" : "w-var(--sidebar-width)"
      } bg-sidebar border-r border-sidebar-border`}
    >
      <SidebarHeader>
        <AccountDetails />
      </SidebarHeader>
      <SidebarContent className="py-2">
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className={
                        isActive
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground hover:text-primary-foreground"
                          : ""
                      }
                    >
                      {item.icon && <item.icon />}
                      <a href={item.url}>
                        {!isCollapsed && <span>{item.title}</span>}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="gap-2">
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupAction title="Add Project">
            {
              <CommonDialog
                Component={CreateProject}
                TriggerButton={
                  <Button
                    variant="ghost"
                    className="p-0 h-fit hover:bg-transparent"
                    onClick={(event) => {
                      if (!canCreateNewProject) {
                        toast("Projects Limit Reached");
                        event.preventDefault();
                        return;
                      }
                    }}
                  >
                    <Plus />
                  </Button>
                }
              />
            }
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {projectList.map((item, index) => {
                return (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuButton className="h-10! px-2!" asChild>
                      <NavLink to={`/${item.id}`} end>
                        <AvatarWithFallBack
                          url={item.url as string}
                          fallback={item.name.substring(0, 2)}
                        />
                        {!isCollapsed && <span>{item.name}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
