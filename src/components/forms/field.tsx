import { useId } from "react";
import { cn } from "cn";

interface FieldProps {
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  /** Receives the ARIA wiring so the label and error stay connected to the control. */
  children: (aria: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}

export function Field({ label, error, optional, className, children }: FieldProps) {
  // Generated ids stay unique even when a previously visited page is kept mounted.
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.9375rem] font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export const controlClass =
  "w-full min-w-0 rounded-(--radius) border border-input bg-white px-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";
