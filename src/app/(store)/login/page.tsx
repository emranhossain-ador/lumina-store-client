"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Chrome } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/misc";
import { FormInput, PasswordInput } from "@/components/common/form-input";
import { useStore } from "@/components/providers";
import { authClient } from "@/lib/auth-client";

const schema = z.object({ email: z.string().email("Enter a valid email"), password: z.string().min(4, "Password must be at least 4 characters"), remember: z.boolean().optional() });
type Values = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  const onSubmit = async (v: Values) => {
    const { data, error } = await authClient.signIn.email({
      email: v.email,
      password: v.password,
      rememberMe: v.remember ?? false,
    });

    if (error) {
      toast.error(error.message ?? "Invalid email or password.");
      return;
    }

    const isAdmin = data?.user?.role === "admin";
    setRole(isAdmin ? "admin" : "customer");
    toast.success(`Welcome back${isAdmin ? ", admin" : ""}!`);
    router.push("/");
    router.refresh();
  };
  return (
    <div className="mx-auto flex max-w-md px-4 py-14">
      <Card className="w-full p-8">

        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Log in to continue shopping.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>

          <FormInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <PasswordInput
            label="Password"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-primary" {...register("remember")} />Remember me</label>
            <button type="button" onClick={() => toast.info("Password reset is not available in the demo")} className="text-primary hover:underline">Forgot password?</button>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>Login</Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" />
        </div>

        <Button variant="outline" className="w-full" onClick={() => toast.info("Google login is UI-only in this demo")}><Chrome className="h-4 w-4" />Continue with Google</Button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here?
          <Link href="/register" className="font-medium text-primary hover:underline">Create an account</Link>
        </p>

      </Card>
    </div>
  );
}
