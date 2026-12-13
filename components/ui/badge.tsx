import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/90",
        secondary:
          "bg-surface-subtle text-secondary-foreground [a]:hover:bg-velour-200/70 dark:[a]:hover:bg-velour-800/80",
        accent:
          "bg-brand-accent-soft text-brand-accent-text [a]:hover:bg-terracotta-200/70 dark:[a]:hover:bg-terracotta-950",
        pending: "bg-status-pending-bg text-status-pending-fg",
        confirmed: "bg-status-confirmed-bg text-status-confirmed-fg",
        cancelled: "bg-status-cancelled-bg text-status-cancelled-fg",
        unpaid: "bg-status-unpaid-bg text-status-unpaid-fg",
        destructive: "bg-status-cancelled-bg text-status-cancelled-fg",
        outline: "border-border text-foreground [a]:hover:bg-surface-subtle",
        ghost: "hover:bg-surface-subtle hover:text-foreground",
        link: "text-brand-accent-text underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
