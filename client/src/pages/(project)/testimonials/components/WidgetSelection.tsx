import widgets from "@/lib/export-individual.json";

export default function WidgetSelection({
  currentWidgetId,
  setCurrentWidget,
}: {
  currentWidgetId: string;
  setCurrentWidget: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <div className="grid grid-cols-2 gap-2  ">
      {Object.entries(widgets).map(([id, widget]) => {
        return (
          <div
            className={`py-4 w-full flex justify-center items-center bg-gradient-to-tr from-gray-100 to-slate-200 rounded-md overflow-hidden cursor-pointer ${
              currentWidgetId === id ? "border-2 border-primary" : ""
            }`}
            role="button"
            onClick={() => setCurrentWidget(id)}
          >
            <img className="hover:scale-110" src={widget.image}></img>
          </div>
        );
      })}
    </div>
  );
}
