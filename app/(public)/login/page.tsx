"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import AuthCard from "@/components/auth/AuthCard";

import { loginUser } from "@/lib/auth.api";
import { useRouter } from "next/navigation";


/* ----------------- CONFIG ----------------- */

// Top 5 most-used email domains (good enough for MVP)
const ALLOWED_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
];

// Password rules
function isStrongPassword(password: string) {
  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,12}$/;
  return strongRegex.test(password);
}

/* ------------------------------------------ */

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function validateEmail(email: string) {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1];
    return ALLOWED_DOMAINS.includes(domain);
  }

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  if (!email) {
    toast.error("Email is required");
    return;
  }

  if (!password) {
    toast.error("Password is required");
    return;
  }

  setLoading(true);

  try {
    const result: any = await loginUser({
      email,
      password,
    });

    // Store token (temporary – cookie later)
    sessionStorage.setItem("token", result.token);

    toast.success("Login successful");

    if (result.user?.role === "buyer") {
      router.push("/dashboard");
    } else {
      router.push("/seller/dashboard");
    }
  } catch (err: any) {
    toast.error(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
}


  function handleForgotPassword() {
    toast("OTP will be sent to your email 📩", {
      icon: "🔐",
    });

    // Later:
    // 1. Ask email
    // 2. Send OTP
    // 3. Verify OTP
    // 4. Reset password
  }

  return (
    <AuthCard title="Welcome back" subtitle="Login to your PureWhite account">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="you@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <p className="mt-1 text-xs text-gray-500">
            Allowed: Gmail, Yahoo, Outlook, Hotmail, iCloud
          </p>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-black"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Password must be between 8 and 12 characters.
          </p>
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-gray-600 hover:text-black"
          >
            Forgot password?
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-800 transition disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-gray-500">
        Don’t have an account?{" "}
        <Link href="/register" className="text-black font-medium">
          Create one
        </Link>
      </p>
    </AuthCard>
  );
}
