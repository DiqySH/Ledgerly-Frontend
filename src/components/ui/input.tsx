import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export const Input = ({
  className,
  type = "text",
  ...props
}: ComponentProps<"input">) => {
  return (
    <input
      className={cn(
        "rounded-lg border border-black/50 px-4 py-2 focus:outline-2 transition-all duration-100 ease-in-out text-sm",
        className
      )}
      type={type}
      {...props}
    />
  );
};
