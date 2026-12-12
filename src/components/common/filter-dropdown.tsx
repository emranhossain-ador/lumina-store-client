import { Select } from "@/components/ui/input";

export interface Option { label: string; value: string }
export function FilterDropdown({ value, onChange, options, label, className }: { value: string; onChange: (v: string) => void; options: Option[]; label: string; className?: string }) {
  return (
    <Select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={className}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </Select>
  );
}
