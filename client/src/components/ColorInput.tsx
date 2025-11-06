import { Input } from "./ui/input";

export function ColorInput({
  colorKey,
  color = "#ffffff",
  opacity = 100,
  handleColorChange,
}: {
  colorKey: string;
  color?: string;
  opacity?: number;
  handleColorChange: (
    key: string,
    updatedValue: string | number,
    isOpacity: boolean
  ) => void;
}) {
  function handleOpacityChange(event: React.ChangeEvent<HTMLInputElement>) {
    let value = Number(event.target.value);

    if (value > 100) value = 100;
    if (value < 0) value = 0;
    handleColorChange(colorKey, value, true);
  }

  return (
    <div className="border-input flex w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] gap-2">
      <Input
        type="color"
        name="color"
        value={color}
        onChange={(event) =>
          handleColorChange(colorKey, event.target.value, false)
        }
        className="hidden"
      />
      <div className="p-[2px] rounded-full border-1 border-black/50">
        <div
          className="w-[24px] h-[24px] rounded-full shadow-lg"
          style={{ backgroundColor: color, opacity: `${opacity}%` }}
        ></div>
      </div>
      <input
        type="text"
        className="flex-1 h-[24px] border-none outline-none focus:outline-none text-sm text-black/70 font-semibold"
        value={color}
        onChange={(event) =>
          handleColorChange(colorKey, event.target.value, false)
        }
      />
      <div className="w-[48px] h-[24px] flex gap-2">
        <input
          type="number"
          min="0"
          max="100"
          className="flex-1 w-[80%] h-[24px] outline-none focus:outline-none text-sm text-black/70 font-semibold border-l-black/60 border-l-2 pl-1"
          value={opacity}
          onChange={handleOpacityChange}
        />
        <span className="w-[20%]">%</span>
      </div>
    </div>
  );
}
