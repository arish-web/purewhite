"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import AuthCard from "@/components/auth/AuthCard";

import { registerUser } from "@/lib/auth.api";
import { useRouter } from "next/navigation";

/* ---------------- CONFIG ---------------- */

const ALLOWED_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
];

function isStrongPassword(password: string) {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,12}$/;
  return regex.test(password);
}

/* ---------------------------------------- */

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  /* Preselect role from URL (?role=seller) */
  useEffect(() => {
    const r = searchParams.get("role");
    if (r === "seller" || r === "buyer") {
      setRole(r);
    }
  }, [searchParams]);

  function allowOnlyLetters(value: string) {
    return value.replace(/[^a-zA-Z\s]/g, "");
  }

  function validateEmail(email: string) {
    if (!email.includes("@")) return false;
    const domain = email.split("@")[1];
    return ALLOWED_DOMAINS.includes(domain);
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Full name is required");
      return;
    }

    if (!email) {
      toast.error("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      toast.error(
        "Only Gmail, Yahoo, Outlook, Hotmail & iCloud emails are allowed"
      );
      return;
    }

    if (!password) {
      toast.error("Password is required");
      return;
    }

    if (password.length < 8 || password.length > 20) {
      toast.error("Password must be 8–12 characters long");
      return;
    }

    setLoading(true);

    try {
      const result: any = await registerUser({
        name,
        email,
        password,
        role,
      });

      sessionStorage.setItem("token", result.token);

      toast.success("Account created successfully");

      if (result.user?.role === "buyer") {
        router.push("/dashboard");
      } else {
        router.push("/seller/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join PureWhite in less than a minute"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selector */}
        <div>
          <label className="block text-sm font-medium mb-2">I want to</label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("buyer")}
              className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                role === "buyer"
                  ? "border-primary bg-muted"
                  : "hover:border-primary"
              }`}
            >
              🥛 Buy Milk
            </button>

            <button
              type="button"
              onClick={() => setRole("seller")}
              className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                role === "seller"
                  ? "border-primary bg-muted"
                  : "hover:border-primary"
              }`}
            >
              🧑‍🌾 Sell Milk
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              const filteredValue = allowOnlyLetters(e.target.value);
              setName(filteredValue);
            }}
            className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="you@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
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
              className="w-full rounded-lg border px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-black"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Password must be between 8 and 12 characters.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary">
          Login
        </Link>
      </p>
    </AuthCard>
  );
}
