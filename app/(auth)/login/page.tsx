
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Eye, EyeOff, Loader2 } from "lucide-react";

import { useLoginMutation } from "../../../src/store/api/authApi"

export default function LoginPage() {
  const router = useRouter();

  const [login, { isLoading, error }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("username", email);
  formData.append("password", password);

  try {
    const result = await login(formData).unwrap();

    // 🔑 persist the token the guard expects
    if (result?.access_token) {
      localStorage.setItem("access_token", result.access_token);
    }

    router.replace("/");
    router.refresh();          
  } catch (err) {
    console.error("Login failed:", err);
  }
};

  const errorMessage =
    error && "data" in error
      ? (error.data as { detail?: string })?.detail
      : "Unable to log in. Please try again.";

  return (
    <main className="min-h-screen bg-[#f7f7f4] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">

        {/* Brand */}
        <Link href="/login" className="flex items-center justify-center gap-2 mb-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4169a8] text-white">
            <FileText size={21} />
          </div>

          <span className="text-xl font-semibold tracking-tight text-[#202522]">
            Papertrail
          </span>
        </Link>

        {/* Login Card */}
        <div className="rounded-2xl border border-[#e7e8e3] bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-[#202522]">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#777d79]">
              Sign in to continue working with your documents.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#202522]"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="h-11 w-full rounded-lg border border-[#e7e8e3] bg-white px-3.5 text-sm text-[#202522] outline-none transition placeholder:text-[#a0a49f] focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#202522]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="h-11 w-full rounded-lg border border-[#e7e8e3] bg-white px-3.5 pr-11 text-sm text-[#202522] outline-none transition placeholder:text-[#a0a49f] focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777d79] hover:text-[#202522]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || !email.trim() || !password}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#4169a8] text-sm font-medium text-white transition hover:bg-[#35598f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-[#e7e8e3] pt-6 text-center">
            <p className="text-sm text-[#777d79]">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-[#4169a8] hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#929791]">
          Your documents. Your research. One workspace.
        </p>
      </div>
    </main>
  );
}
