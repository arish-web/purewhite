import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Fresh Milk, <span className="text-gray-500">Direct from Farmers</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          PureWhite connects local dairy farmers directly with consumers.
          No middlemen. Daily fresh milk. Trusted C2C platform.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register?role=buyer"
            className="rounded-xl bg-black text-white px-8 py-3 text-lg font-medium hover:bg-gray-800 transition"
          >
            Get Fresh Milk
          </Link>

          <Link
            href="/register?role=seller"
            className="rounded-xl border border-gray-300 px-8 py-3 text-lg font-medium hover:bg-gray-100 transition"
          >
            Become a Seller
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center">
            How PureWhite Works
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Local Farmers"
              desc="Milk comes directly from verified local dairy farmers."
            />
            <FeatureCard
              title="Daily Subscription"
              desc="Choose your daily milk quantity. Pause or resume anytime."
            />
            <FeatureCard
              title="Fresh & Trusted"
              desc="No storage. No chemicals. Delivered fresh every day."
            />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold">
              Why Choose PureWhite?
            </h2>

            <ul className="mt-6 space-y-4 text-gray-600">
              <li>✅ Direct farmer to consumer (C2C)</li>
              <li>✅ Fixed daily quantities (500ml – 10L)</li>
              <li>✅ Transparent pricing</li>
              <li>✅ Supports local farmers</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-gray-100 p-10 text-center">
            <p className="text-xl font-semibold">
              “Fresh milk every morning without compromise.”
            </p>
            <p className="mt-2 text-gray-500">
              — PureWhite Promise
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Start Your Daily Milk Journey
        </h2>

        <p className="mt-4 text-gray-300">
          Join hundreds of families and farmers using PureWhite.
        </p>

        <Link
          href="/register"
          className="inline-block mt-8 rounded-xl bg-white text-black px-8 py-3 text-lg font-medium hover:bg-gray-200 transition"
        >
          Create Free Account
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PureWhite. All rights reserved.
      </footer>
    </main>
  );
}

/* ---------- Small reusable card ---------- */
function FeatureCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm border">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}
