import * as React from "react";
import { cn } from "cn";

export default function Badge({ children, className }: React.ComponentProps<'div'> & { children: React.ReactNode }) {
  return (
    <div
      data-slot="badge"
      className={cn(
        'inline-flex items-center gap-2 rounded-full bg-muted/50 px-2 py-1 text-xs font-medium',
        className
      )}
    >
      {children}
    </div>
  );
}
