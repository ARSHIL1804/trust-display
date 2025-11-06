"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useQuery } from "@tanstack/react-query";
import type { ProjectsListItem } from "@/lib/types";
import { communicationProxyService } from "@/services/communication-proxy.service";
import AvatarWithFallBack from "@/components/AvatarWithFallback";
import { toast } from "sonner";
import { useProject } from "@/lib/hooks";

export function ProjectSwitcher() {
  const { isMobile } = useSidebar();
  const { project } = useProject();

  let projectList: ProjectsListItem[] = [];
  let canCreateNewProject: boolean = false;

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
    refetchOnWindowFocus: false,
  });

  const { data: canCreateNewProjectRes } = useQuery<boolean, Error>({
    queryKey: ["can-create-project"],
    queryFn: async () => {
      const { canUserCreateProject }: { canUserCreateProject: boolean } =
        await communicationProxyService.get<{ canUserCreateProject: boolean }>({
          url: "projects/can-user-create-project",
        });
      return canUserCreateProject;
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  if (projectListRes) {
    projectList = projectListRes;
  }

  if (canCreateNewProjectRes) {
    canCreateNewProject = canCreateNewProjectRes;
  }

  
  const currentProject: ProjectsListItem = projectList.filter(
    (item) => item.id === project?.id
  )[0];


  console.log(currentProject, project?.id, projectList)
  if(!currentProject)return <></>;
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <AvatarWithFallBack
                  url={currentProject.url as string}
                  fallback={currentProject.name.substring(0, 2)}
                />
              </div>
              <div className="flex gap-0.5 leading-none">
                <span className="">{currentProject.name}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width)"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            {projectList.map((item, index) => (
              <DropdownMenuItem key={index}>
                <div className="flex justify-between w-full items-center">
                  <div className="flex items-center gap-2">
                    <AvatarWithFallBack
                      url={item.url as string}
                      fallback={item.name.substring(0, 2)}
                    />
                    <span>{item.name}</span>
                  </div>

                  {item.id === project?.id && <Check />}
                </div>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => {
                if (!canCreateNewProject) {
                  toast("Projects Limit Reached");
                  return;
                }
              }}
            >
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">
                Create new project
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
