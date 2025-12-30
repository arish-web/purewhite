"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { registerUser } from "@/services/authService";
import toast from "react-hot-toast";

export default function SellerRegister() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    country: "IN",
    phone: "",
    email: "",
    password: "",
    businessName: "",
    district: "",
    role: "seller",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validateForm() {
    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      toast.error("Name must contain letters only");
      return false;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return false;
    }

    if (form.email) {
      const allowedDomains = [
        "gmail.com",
        "yahoo.com",
        "outlook.com",
        "hotmail.com",
        "icloud.com",
      ];
      const domain = form.email.split("@")[1];
      if (!allowedDomains.includes(domain)) {
        toast.error("Email domain not allowed");
        return false;
      }
    }

    if (
      !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}/.test(form.password)
    ) {
      toast.error(
        "Password must include uppercase, lowercase, number & symbol"
      );
      return false;
    }

    if (form.businessName.length < 3 || form.businessName.length > 50) {
      toast.error("Business name must be 3–50 characters");
      return false;
    }

    if (!/^[A-Za-z\s]+$/.test(form.district)) {
      toast.error("District must contain letters only");
      return false;
    }

    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await registerUser(form);
      toast.success("Account created successfully");
      router.push("/seller-login");
    } catch (err: any) {
      toast.error(err || "Registration failed");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl border shadow-sm"
      >
        <h1 className="text-2xl font-bold text-center">
          Start Your Free Trial
        </h1>

        <p className="mt-2 text-sm text-gray-600 text-center">
          Create your seller account in under a minute.
        </p>

        <div className="mt-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ravi Kumar"
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter Phone"
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full border rounded-lg px-3 py-2 pr-10"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {/* {showPassword ? "🙈" : "👁️"} */}
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Business Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Business Name
            </label>
            <input
              name="businessName"
              value={form.businessName}
              onChange={handleChange}
              placeholder="Ravi Milk Supply"
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* District */}
          <div>
            <label className="block text-sm font-medium mb-1">
              District / Area
            </label>
            <input
              name="district"
              value={form.district}
              onChange={handleChange}
              placeholder="Chennai"
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-900"
        >
          Create Seller Account
        </button>

        <p className="mt-4 text-xs text-gray-500 text-center">
          No credit card required · 7-day free trial
        </p>
      </form>
    </main>
  );
}
