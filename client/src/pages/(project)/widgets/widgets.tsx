import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function Widgets() {
  const navigate = useNavigate();
  const { projectId } = useParams();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className=" text-lg font-semibold">Widgets</span>
        <Button onClick={() => navigate("add")}>
          <Plus /> <span>Create Widget</span>
        </Button>
      </div>
    </div>
  );
}
