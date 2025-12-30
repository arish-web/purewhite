import Navbar from "@/components/navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />

      {/* HERO */}
      <section className="px-6 py-24 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Run Your <span className="text-gray-500">Milk Delivery Business</span>{" "}
          Smarter
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          PureWhite helps milk sellers manage customers, deliveries, and billing
          — without notebooks or WhatsApp chaos.
        </p>

        <div className="mt-10 flex justify-center">
          <Link
            href="/seller-register"
            className="rounded-xl bg-black text-white px-10 py-4 text-lg font-medium hover:bg-gray-800 transition"
          >
            Start Free Trial
          </Link>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          7-day free trial · No credit card required
        </p>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            title="Customer Management"
            desc="Add customers, control quantities, and manage pause or resume requests."
          />
          <FeatureCard
            title="Daily Delivery Tracking"
            desc="Automatically track daily milk deliveries with accurate pricing."
          />
          <FeatureCard
            title="Monthly Billing"
            desc="Generate monthly bills, track payments, and pending dues instantly."
          />
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold">Simple Monthly Pricing</h2>
        <p className="mt-4 text-gray-600">
          Choose a plan based on your customer volume.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PriceCard title="Starter" price="₹299 / month" desc="Up to 50 customers" />
          <PriceCard title="Growth" price="₹599 / month" desc="Up to 200 customers" />
          <PriceCard title="Pro" price="₹999 / month" desc="Unlimited customers + reports" />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-black text-white py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Start Managing Your Milk Business Today
        </h2>
        <Link
          href="/seller-register"
          className="inline-block mt-8 rounded-xl bg-white text-black px-10 py-4 text-lg font-medium"
        >
          Start Free Trial
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PureWhite. All rights reserved.
      </footer>
    </main>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm border text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}

function PriceCard({ title, price, desc }: { title: string; price: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm border">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-2xl font-bold">{price}</p>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}

