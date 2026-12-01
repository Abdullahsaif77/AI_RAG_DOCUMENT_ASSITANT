"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Eye, EyeOff, Loader2 } from "lucide-react";

import { useRegisterMutation } from "../../../src/store/api/authApi"

export default function RegisterPage() {
  const router = useRouter();

  const [register, { isLoading, error }] = useRegisterMutation();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    try {
      await register({ username, email, password }).unwrap();
      router.push("/login");
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const errorMessage =
    error && "data" in error
      ? (error.data as { detail?: string })?.detail
      : "Unable to create your account. Please try again.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f4] px-5 py-12">
      <div className="w-full max-w-md">

        <Link href="/register" className="mb-10 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4169a8] text-white">
            <FileText size={21} />
          </div>
          <span className="text-xl font-semibold tracking-tight text-[#202522]">
            Papertrail
          </span>
        </Link>

        <div className="rounded-2xl border border-[#e7e8e3] bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-[#202522]">
              Create your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#777d79]">
              Get started with your personal document workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="mb-2 block text-sm font-medium text-[#202522]">
                Username
              </label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your username"
                minLength={3}
                maxLength={50}
                required
                autoComplete="username"
                className="h-11 w-full rounded-lg border border-[#e7e8e3] px-3.5 text-sm outline-none focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#202522]">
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
                className="h-11 w-full rounded-lg border border-[#e7e8e3] px-3.5 text-sm outline-none focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#202522]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  maxLength={72}
                  required
                  autoComplete="new-password"
                  className="h-11 w-full rounded-lg border border-[#e7e8e3] px-3.5 pr-11 text-sm outline-none focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777d79]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-[#202522]">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required
                autoComplete="new-password"
                className="h-11 w-full rounded-lg border border-[#e7e8e3] px-3.5 text-sm outline-none focus:border-[#4169a8] focus:ring-2 focus:ring-[#4169a8]/10"
              />
            </div>

            {(formError || error) && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                {formError || errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !username.trim() || !email.trim() || !password || !confirmPassword}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#4169a8] text-sm font-medium text-white transition hover:bg-[#35598f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-[#e7e8e3] pt-6 text-center">
            <p className="text-sm text-[#777d79]">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-[#4169a8] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
