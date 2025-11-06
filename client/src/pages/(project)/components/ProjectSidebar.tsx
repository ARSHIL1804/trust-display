import { FormInput, Home, Layout, Settings, TimerIcon, Users } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ProjectSwitcher } from "./ProjectSwtitcher";
import AccountDetails from "@/pages/(main)/components/AccountDetails";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { title: "Dashboard", url: "dashboard", icon: Home },
  {
    title: "Forms",
    url: "forms",
    icon: FormInput,
    isComingSoon: true,
  },
  { title: "Testimonials", url: "testimonials", icon: Users },
  { title: "Widgets", url: "widgets", icon: Layout },
  
  // { title: "Collect Form", url: "forms", icon: Settings },
  // { title: "API & Embeds", url: "api", icon: Link },
  // { title: "Social Integrations", url: "social", icon: Bell },
  { title: "Settings", url: "settings", icon: Settings },
];

export function ProjectSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar
      className={`${
        isCollapsed ? "w-14" : "w-var(--sidebar-width)"
      } bg-sidebar border-r border-sidebar-border`}
      collapsible="icon"
    >
      <SidebarHeader>
        <ProjectSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {menuItems.map((item) => {
                const currPath = location.pathname.split("/");
                const isActive = currPath[currPath.length - 1] === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      disabled={item.isComingSoon}
                      className={
                        isActive
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground hover:text-primary-foreground"
                          : ""
                      }
                    >
                      <NavLink
                        to={item.url}
                        className="flex gap-2 items-center w-full"
                      >
                        {item.icon && <item.icon size={16} />}
                        {!isCollapsed && <span>{item.title}</span>}
                      </NavLink>
                      {item.isComingSoon && (
                        <Badge className="flex text-xs">
                          <TimerIcon /> <span>Comming soon</span>{" "}
                        </Badge>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <AccountDetails />
      </SidebarFooter>
    </Sidebar>
  );
}
