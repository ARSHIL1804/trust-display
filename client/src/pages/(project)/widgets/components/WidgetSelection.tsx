import React from "react";

const widgets = {
  "7613c21a-7d15-4209-9bc8-cba176d4cd92": {
    id: "7613c21a-7d15-4209-9bc8-cba176d4cd92",
    name: "Widget1",
    Component: "Widget1",
  },
  "15d2dbc2-1aa9-4df7-b766-47da7ba9b5eb": {
    id: "15d2dbc2-1aa9-4df7-b766-47da7ba9b5eb",
    name: "Widget2",
    Component: "Widget2",
  },
  "898819b7-cd2c-4460-8017-b74e95fd1e9f": {
    id: "898819b7-cd2c-4460-8017-b74e95fd1e9f",
    name: "Widget3",
    Component: "Widget3",
  },
  "898819b7-cd2c-4460-8017-b74e95fd4e9f": {
    id: "898819b7-cd2c-4460-8017-b74e95fd4e9f",
    name: "Widget4",
    Component: "Widget4",
  },
  "898819b7-cd2c-4460-8014-b74e95fd4e9f": {
    id: "898819b7-cd2c-4460-8014-b74e95fd4e9f",
    name: "Widget5",
    Component: "Widget5",
  },
  "898819b7-cd2c-4460-8012-b74e95fd4e9f": {
    id: "898819b7-cd2c-4460-8012-b74e95fd4e9f",
    name: "Widget6",
    image:
      "https://res.cloudinary.com/dqvamm7h4/image/upload/v1755461667/Screenshot_2025-08-18_011543-removebg-preview_zoroyq.png",
    Component: "Widget6",
  },
};

export default function WidgetSelection({
  currentWidgetId,
  setCurrentWidget,
}: {
  currentWidgetId: string;
  setCurrentWidget: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <div className="grid grid-cols-2 gap-2  ">
      {Object.entries(widgets).map(([id, widget], index) => {
        return (
          <div
            className={`py-4 w-full flex justify-center items-center bg-gradient-to-tr from-gray-100 to-slate-200 rounded-md overflow-hidden cursor-pointer ${
              currentWidgetId === id ? "border-2 border-primary" : ""
            }`}
            role="button"
            onClick={() => setCurrentWidget(id)}
          >
            <span>{index+1}</span>
          </div>
        );
      })}
    </div>
  );
}
