import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function ShuttlecockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("h-6 w-6", props.className)}
    >
      <path d="M7 13l-3 3 3 3" />
      <path d="M18 10l3-3-3-3" />
      <path d="M12.5 11.5L4 20" />
      <path d="M11.5 12.5L20 4" />
      <path d="M7 3l3 3-3 3" />
      <path d="M18 20l-3-3 3-3" />
      <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0" fill="currentColor" />
    </svg>
  );
}
