import * as React from "react";
import { Input, Select, Textarea } from "@/components/ui/input";

export const Field = ({ label, error, htmlFor, children }: { label: string; error?: string; htmlFor?: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <label htmlFor={htmlFor} className="text-sm font-medium">{label}</label>
    {children}
    {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
  </div>
);

type W = { label: string; error?: string };
export const FormInput = React.forwardRef<HTMLInputElement, W & React.InputHTMLAttributes<HTMLInputElement>>(({ label, error, id, ...p }, ref) => {
  const rid = id ?? p.name ?? label;
  return <Field label={label} error={error} htmlFor={rid}><Input id={rid} ref={ref} aria-invalid={!!error} {...p} /></Field>;
});
FormInput.displayName = "FormInput";

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, W & React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ label, error, id, ...p }, ref) => {
  const rid = id ?? p.name ?? label;
  return <Field label={label} error={error} htmlFor={rid}><Textarea id={rid} ref={ref} {...p} /></Field>;
});
FormTextarea.displayName = "FormTextarea";

export const FormSelect = React.forwardRef<HTMLSelectElement, W & React.SelectHTMLAttributes<HTMLSelectElement>>(({ label, error, id, children, ...p }, ref) => {
  const rid = id ?? p.name ?? label;
  return <Field label={label} error={error} htmlFor={rid}><Select id={rid} ref={ref} {...p}>{children}</Select></Field>;
});
FormSelect.displayName = "FormSelect";

export const PasswordInput = React.forwardRef<HTMLInputElement, W & React.InputHTMLAttributes<HTMLInputElement>>(({ label, error, id, ...p }, ref) => {
  const [show, setShow] = React.useState(false);
  const rid = id ?? p.name ?? label;
  return (
    <Field label={label} error={error} htmlFor={rid}>
      <div className="relative">
        <Input id={rid} ref={ref} type={show ? "text" : "password"} className="pr-10" aria-invalid={!!error} {...p} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          {/* eslint-disable-next-line */}
          <span className="text-xs font-medium">{show ? "Hide" : "Show"}</span>
        </button>
      </div>
    </Field>
  );
});
PasswordInput.displayName = "PasswordInput";
