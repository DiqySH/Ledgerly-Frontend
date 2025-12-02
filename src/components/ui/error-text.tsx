import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export const ErrorText = ({
  children,
  className,
  ...props
}: ComponentProps<"span">) => {
  return (
    <span className={cn("text-sm text-red-500", className)} {...props}>
      {children}
    </span>
  );
};
