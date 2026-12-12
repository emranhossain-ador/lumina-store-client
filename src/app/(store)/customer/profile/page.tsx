"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Camera, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/misc";
import { FormInput, FormTextarea, PasswordInput } from "@/components/common/form-input";
import { customerProfile } from "@/data/mock";
import { img } from "@/lib/utils";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"), email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"), address: z.string().min(8, "Enter your address"),
});
const pwSchema = z.object({
  current: z.string().min(1, "Enter your current password"), next: z.string().min(8, "At least 8 characters"), confirm: z.string(),
}).refine((d) => d.next === d.confirm, { path: ["confirm"], message: "Passwords do not match" });
type P = z.infer<typeof profileSchema>; type W = z.infer<typeof pwSchema>;

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [avatar, setAvatar] = useState(img("avatar-amelia", 200, 200));
  const file = useRef<HTMLInputElement>(null);
  const pf = useForm<P>({ resolver: zodResolver(profileSchema), defaultValues: customerProfile });
  const pw = useForm<W>({ resolver: zodResolver(pwSchema) });

  const upload = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { setAvatar(String(r.result)); toast.success("Avatar updated"); };
    r.readAsDataURL(f);
  };
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
      <Card className="p-6">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="relative h-24 w-24">
            <div className="relative h-24 w-24 overflow-hidden rounded-full bg-muted"><Image src={avatar} alt="Avatar" fill unoptimized sizes="96px" className="object-cover" /></div>
            <button type="button" onClick={() => file.current?.click()} aria-label="Upload avatar" className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground shadow"><Camera className="h-4 w-4" /></button>
            <input ref={file} type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          </div>
          <div className="flex-1"><h2 className="text-xl font-semibold">{customerProfile.name}</h2><p className="text-sm text-muted-foreground">{customerProfile.email}</p></div>
          <Button variant={editing ? "secondary" : "outline"} onClick={() => setEditing((e) => !e)}><Pencil className="h-4 w-4" />{editing ? "Cancel" : "Edit profile"}</Button>
        </div>
        <form onSubmit={pf.handleSubmit(() => { setEditing(false); toast.success("Profile saved"); })} className="mt-6 space-y-4" noValidate>
          <fieldset disabled={!editing} className="grid gap-4 sm:grid-cols-2">
            <FormInput label="Full name" error={pf.formState.errors.name?.message} {...pf.register("name")} />
            <FormInput label="Email" type="email" error={pf.formState.errors.email?.message} {...pf.register("email")} />
            <FormInput label="Phone number" error={pf.formState.errors.phone?.message} {...pf.register("phone")} />
            <div className="sm:col-span-2"><FormTextarea label="Address" error={pf.formState.errors.address?.message} {...pf.register("address")} /></div>
          </fieldset>
          {editing && <Button type="submit">Save Changes</Button>}
        </form>
      </Card>
      <Card className="p-6">
        <h2 className="text-lg font-semibold">Change password</h2>
        <form onSubmit={pw.handleSubmit(() => { pw.reset(); toast.success("Password updated"); })} className="mt-4 grid gap-4 sm:grid-cols-3" noValidate>
          <PasswordInput label="Current password" error={pw.formState.errors.current?.message} {...pw.register("current")} />
          <PasswordInput label="New password" error={pw.formState.errors.next?.message} {...pw.register("next")} />
          <PasswordInput label="Confirm new password" error={pw.formState.errors.confirm?.message} {...pw.register("confirm")} />
          <div className="sm:col-span-3"><Button type="submit">Save Changes</Button></div>
        </form>
      </Card>
    </div>
  );
}
