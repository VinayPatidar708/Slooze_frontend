"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@apollo/client";
import { LOGIN_MUTATION } from "@/lib/graphql";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { showToast } from "@/components/ui/Toast";
import type { AuthUser } from "@/lib/auth";

const schema = z.object({
  email:    z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type Fields = z.infer<typeof schema>;

export default function LoginPage() {
  const { user, login } = useAuth();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<Fields>({
    resolver: zodResolver(schema),
  });

  const [doLogin, { loading }] = useMutation(LOGIN_MUTATION, {
    onError: (err) => showToast(err.message, "error"),
  });

  // already logged in
  useEffect(() => {
    if (user) router.replace(user.role === "MANAGER" ? "/dashboard" : "/products");
  }, [user, router]);

  async function submit(data: Fields) {
    const res = await doLogin({ variables: data });
    if (res.data?.login) {
      const { token, user: u } = res.data.login;
      login({ ...u, token } as AuthUser);
      showToast(`Welcome back, ${u.name}!`, "success");
      router.push(u.role === "MANAGER" ? "/dashboard" : "/products");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0f1117] px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-xl font-bold mb-3">
            S
          </div>
          <h1 className="text-2xl font-bold">Welcome to Slooze</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Commodities Management Platform</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-[#1a1d2e] rounded-xl border dark:border-[#2a2d3e] shadow-sm p-8">
          <h2 className="text-lg font-semibold mb-6">Sign in to your account</h2>

          <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register("password")}
            />
            <Button type="submit" loading={loading} size="lg" className="mt-2 w-full">
              Sign In
            </Button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-3 rounded-lg bg-gray-50 dark:bg-[#0f1117] border dark:border-[#2a2d3e]">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Demo credentials</p>
            <div className="flex flex-col gap-1 text-xs text-gray-600 dark:text-gray-300 font-mono">
              <span>manager@slooze.com / manager123</span>
              <span>keeper@slooze.com / keeper123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
