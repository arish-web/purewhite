import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold">PureWhite</span>

        <nav className="flex gap-6 text-sm">
          <Link href="#features">Features</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="/seller-login">Seller Login</Link>
        </nav>
      </div>
    </header>
  );
}
