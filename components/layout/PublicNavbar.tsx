import Link from "next/link";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          PureWhite 🥛
        </Link>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/sellers" className="text-gray-600 hover:text-black">
            Sellers
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-black">
            About
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-gray-600 hover:text-black"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-black text-white px-4 py-2 text-sm hover:bg-gray-800 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
