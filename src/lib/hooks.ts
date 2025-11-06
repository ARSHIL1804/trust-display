import { AuthContext } from "@/app/contexts/AuthContext";
import { ProjectContext } from "@/app/contexts/ProjectContext";
import { useContext } from "react";

export const useAuth = () => useContext(AuthContext);
export const useProject = () => useContext(ProjectContext);

