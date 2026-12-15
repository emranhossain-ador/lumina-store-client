"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/misc";
import { FormInput, PasswordInput } from "@/components/common/form-input";
import { authClient } from "@/lib/auth-client";

const schema = z.object({
  name: z
    .string()
    .min(3, "At least 3 characters")
    .max(50, "Up to 50 characters"),

  username: z
    .string()
    .min(3, "At least 3 characters")
    .max(30, "Up to 30 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Only letters, numbers and underscores"
    ),

  email: z.string().email("Enter a valid email"),

  password: z
    .string()
    .min(4, "At least 4 characters")
    .regex(/\d/, "Include at least one number"),

  confirm: z.string(),

  terms: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the terms",
    }),
  }),
}).refine((d) => d.password === d.confirm, {
  path: ["confirm"],
  message: "Passwords do not match",
});

type Values = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (v: Values) => {
    const { error } = await authClient.signUp.email({
      name: v.name,
      username: v.username.toLowerCase(),
      email: v.email,
      password: v.password,
    });

    if (error) {
      toast.error(
        error.message ?? "Registration failed. Please try again."
      );
      return;
    }

    toast.success("Registration successful!", {
      duration: 4000,
    });

    router.push("/login");
  };

  return (
    <div className="mx-auto flex max-w-lg px-4 py-14">
      <Card className="w-full p-8">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Start shopping in less than a minute.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          <FormInput
            label="Full Name"
            type="text"
            autoComplete="name"
            placeholder="Md Emran Hossain"
            error={errors.name?.message}
            {...register("name")}
          />

          <FormInput
            label="Username"
            type="text"
            autoComplete="username"
            placeholder="emran_hossain"
            error={errors.username?.message}
            {...register("username")}
          />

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
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />

          <PasswordInput
            label="Confirm password"
            autoComplete="new-password"
            error={errors.confirm?.message}
            {...register("confirm")}
          />

          <div>
            <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-primary" {...register("terms")} />I agree to the Terms &amp; Conditions and Privacy Policy</label>
            {errors.terms && <p role="alert" className="mt-1 text-xs text-destructive">{errors.terms.message}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>Create account</Button>

        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">Already registered? <Link href="/login" className="font-medium text-primary hover:underline">Log in</Link></p>
      </Card>
    </div>
  );
}
