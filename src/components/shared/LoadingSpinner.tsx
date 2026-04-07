import { cn } from "@/lib/utils";

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div className="flex items-center justify-center py-16">
      <div
        className={cn(
          "h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary",
          className
        )}
      />
    </div>
  );
}
