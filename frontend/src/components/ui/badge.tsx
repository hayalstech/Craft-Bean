import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-coffee-gold focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-coffee-dark text-white shadow hover:bg-coffee-gold",
        secondary:
          "border-transparent bg-coffee-medium text-white hover:bg-coffee-medium/80",
        destructive:
          "border-transparent bg-red-500 text-white shadow hover:bg-red-500/90",
        outline: "text-coffee-dark border-coffee-medium/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }