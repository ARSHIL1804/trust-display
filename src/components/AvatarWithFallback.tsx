import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function AvatarWithFallBack({
  url,
  fallback,
  size = 32,
  fallbackSize=16,
}: {
  url: string;
  fallback: string;
  size ?:number,
  fallbackSize ?: number
}) {
  return (
    <Avatar style={{ width: `${size}px`, height: `${size}px` }} className="shadow-lg">
      <AvatarImage src={url}  />
      <AvatarFallback className="text-lg" style={{fontSize: `${fallbackSize}px`}}>{fallback}</AvatarFallback>
    </Avatar>
  );
}
