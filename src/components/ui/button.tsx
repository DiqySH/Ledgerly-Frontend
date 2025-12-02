import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const buttonVariants = cva("", {
  variants: {
    variant: {
      default:
        "text-sm text-white border border-black/50 px-4 py-2 rounded-lg cursor-pointer bg-[#85BB65] hover:bg-[#85BB65]/90 hover:border-black/75",
      secondary:
        "text-sm text-black border border-black/50 px-4 py-2 rounded-lg cursor-pointer bg-white hover:bg-black/2.5 hover:border-black/75",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const Button = ({
  children,
  className,
  variant,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants>) => {
  return (
    <button className={cn(buttonVariants({ variant, className }))} {...props}>
      {children}
    </button>
  );
};
