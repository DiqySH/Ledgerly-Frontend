import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const inputVariants = cva("", {
  variants: {
    variant: {
      default: "",
      primary: "",
    },
    defaultVariants: {
      variant: "default",
    },
  },
});

export const Input = ({
  className,
  variant,
  ...props
}: ComponentProps<"input"> & VariantProps<typeof inputVariants>) => {
  return (
    <input className={cn(inputVariants({ variant, className }))} {...props} />
  );
};
