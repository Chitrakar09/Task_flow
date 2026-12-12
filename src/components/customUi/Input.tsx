import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

/** Shared look for every form control: same height, border, radius and focus ring. */
const controlStyles =
  "w-full rounded-lg border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 " +
  "transition-colors hover:border-brand/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 " +
  "disabled:cursor-not-allowed disabled:bg-canvas disabled:text-muted";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlStyles, "h-11", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(controlStyles, "min-h-24 resize-none py-2.5", className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cn(controlStyles, "h-11 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

interface FieldProps {
  label: string;
  htmlFor?: string;
  /** Shows "*" when true, "(optional)" when false */
  required?: boolean;
  children: ReactNode;
}

export function Field({ label, htmlFor, required, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
        {label}{" "}
        {required ? (
          <span className="text-danger" aria-hidden="true">*</span>
        ) : (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
    </div>
  );
}
