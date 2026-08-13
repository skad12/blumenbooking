"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ROLE_LABELS } from "@blumen/config";
import { useAuth } from "@/contexts/auth-context";
import { ApiError } from "@/lib/api-client";
import { USE_MOCK, WEB_URL } from "@/config/env";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas";
import {
  DEMO_PASSWORD,
  LOGIN_ROLE_OPTIONS,
} from "@/features/auth/login-roles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LoginForm() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: USE_MOCK ? "frontdesk@blumenbooking.com" : "",
      password: USE_MOCK ? DEMO_PASSWORD : "",
      rememberMe: true,
    },
  });

  const rememberMe = watch("rememberMe");

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login({
        email: values.email,
        password: values.password,
        rememberMe: values.rememberMe,
      });
      toast.success("Signed in");
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : error instanceof Error
            ? error.message
            : "Unable to sign in";
      toast.error(message);
    }
  });

  return (
    <div className="w-full max-w-md">
      <Card className="border-border/70 shadow-xl shadow-teal-950/5">
        <CardHeader className="space-y-3">
          <div className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            Blumen Booking
          </div>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>
            Use your workspace email and password. Your role and dashboard are
            applied automatically after authentication.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-sm text-destructive" role="alert">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                {...register("password")}
              />
              {errors.password ? (
                <p className="text-sm text-destructive" role="alert">
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="rememberMe"
                checked={Boolean(rememberMe)}
                onCheckedChange={(checked) =>
                  setValue("rememberMe", checked === true)
                }
              />
              <Label htmlFor="rememberMe" className="font-normal">
                Keep me signed in
              </Label>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>

            {USE_MOCK ? (
              <div className="space-y-2 rounded-lg border border-border bg-muted/40 p-3">
                <p className="text-xs text-muted-foreground">
                  Demo password:{" "}
                  <span className="font-medium text-foreground">
                    {DEMO_PASSWORD}
                  </span>
                </p>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Quick fill
                </p>
                <ul className="grid gap-1 sm:grid-cols-2">
                  {LOGIN_ROLE_OPTIONS.map((option) => (
                    <li key={option.role}>
                      <button
                        type="button"
                        className="w-full rounded-md px-2 py-1.5 text-left text-xs text-foreground hover:bg-accent"
                        onClick={() => {
                          setValue("email", option.email, {
                            shouldValidate: true,
                          });
                          setValue("password", DEMO_PASSWORD, {
                            shouldValidate: true,
                          });
                        }}
                      >
                        <span className="font-medium">
                          {ROLE_LABELS[option.role] ?? option.label}
                        </span>
                        <span className="mt-0.5 block truncate text-muted-foreground">
                          {option.email}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2">
          <a
            href={WEB_URL}
            className="text-xs font-medium text-primary hover:underline"
          >
            ← Back to Blumen Booking site
          </a>
        </CardFooter>
      </Card>
    </div>
  );
}
