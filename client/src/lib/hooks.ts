import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { ProjectContext } from "@/contexts/ProjectContext";

export const useAuth = () => useContext(AuthContext);
export const useProject = () => useContext(ProjectContext);

