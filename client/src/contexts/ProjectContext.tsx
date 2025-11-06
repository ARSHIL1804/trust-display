import type { ProjectContextType, ProjectsListItem } from "@/lib/types";
import { communicationProxyService } from "@/services/communication-proxy.service";
import { useQuery } from "@tanstack/react-query";
import { createContext } from "react";
import { useParams } from "react-router-dom";


const ProjectContext = createContext<ProjectContextType>({
    project: null
})


const ProjectProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

    const { projectId } = useParams<{ projectId: string }>();

    const { data: project } = useQuery<ProjectsListItem, Error>({
        queryKey: ["project", projectId],
        queryFn: async () => {
        const project: ProjectsListItem = await communicationProxyService.get<
            ProjectsListItem
        >({
            url: `projects/${projectId}`,
        });
        console.log(project);
        return project as ProjectsListItem;
        },
        retry: false,
        refetchOnWindowFocus: false,
        enabled: !!projectId
    });

    if (!project)return<></>;

    return (
        <ProjectContext.Provider value={{project}}>
            {children}
        </ProjectContext.Provider>
    )
};


export {
    ProjectContext,
    ProjectProvider
}
