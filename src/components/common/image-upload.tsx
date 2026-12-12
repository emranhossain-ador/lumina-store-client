"use client";
import Image from "next/image";
import { useRef } from "react";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ImageUpload({ value, onChange, label = "Image" }: { value: string; onChange: (v: string) => void; label?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const pick = (f?: File) => {
    if (!f) return;
    if (f.size > 500_000) return toast.error("Image must be under 500 KB");
    const r = new FileReader();
    r.onload = () => onChange(String(r.result));
    r.readAsDataURL(f);
  };
  return (
    <div className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted">
          {value ? <Image src={value} alt="Preview" fill unoptimized className="object-cover" sizes="80px" /> : <ImagePlus className="h-6 w-6 text-muted-foreground" />}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => ref.current?.click()}>{value ? "Change" : "Upload"}</Button>
          {value && <Button variant="ghost" size="sm" onClick={() => onChange("")}><X className="h-3.5 w-3.5" />Remove</Button>}
        </div>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      </div>
    </div>
  );
}
