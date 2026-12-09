import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

export const meta: MetaFunction = () => [
  { title: "Sausage Therapy | From True to Tremendous" },
  { name: "description", content: "New online elements for the Sausage Therapy empire. Digital academy, perpetual memberships, automated bookings, impact dashboards. Healing with dachshunds. Payments to CommBank." },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-cream text-forest">
      <nav className="bg-forest text-cream px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="text-2xl font-bold">SAUSAGE THERAPY</div>
        <div className="space-x-6">
          <Link to="/academy" className="hover:text-gold">Academy</Link>
          <Link to="/membership" className="hover:text-gold">Membership</Link>
          <Link to="/bookings" className="hover:text-gold">Book</Link>
          <Link to="/dashboard" className="hover:text-gold">Dashboard</Link>
          <Link to="/visuals" className="hover:text-gold">Visuals</Link>
        </div>
      </nav>

      <section className="relative h-[80vh] flex items-center justify-center bg-cover bg-center" style={{backgroundImage: "url('/hero.jpg')"}}>
        <div className="absolute inset-0 bg-forest/60"></div>
        <div className="relative text-center text-cream px-6 max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-serif mb-6">From True to Tremendous</h1>
          <p className="text-2xl md:text-3xl mb-8">New online elements live: Digital Academy • Perpetual Memberships • Automated Bookings • Impact Dashboards • Visual Wealth Engine</p>
          <div className="space-x-4">
            <Link to="/membership" className="bg-gold text-forest px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition inline-block">Join Inner Circle $47/mo</Link>
            <Link to="/academy" className="bg-white text-forest px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition inline-block">Start Foundations Course</Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-5xl font-serif text-center mb-16">New Online Elements Added</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Digital Academy</h3>
            <p className="mb-4">Self-paced Foundations of Dachshund-Assisted Therapy. Ethics, facilitation, NDIS pathways, corporate wellness. Instant access after payment.</p>
            <Link to="/academy" className="text-gold font-bold text-lg">Enroll Now →</Link>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Perpetual Membership</h3>
            <p className="mb-4">$47/month Inner Circle. Live sessions, resource library, priority bookings, dachshund wisdom drops, impact updates. Cancel anytime.</p>
            <Link to="/membership" className="text-gold font-bold text-lg">Join →</Link>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Automated Bookings</h3>
            <p className="mb-4">Request 1:1 sessions ($150+), corporate events ($450+), NDIS-friendly, mobile Toyota Coaster. Stripe payments settle to CommBank.</p>
            <Link to="/bookings" className="text-gold font-bold text-lg">Book Session →</Link>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Impact Dashboard</h3>
            <p className="mb-4">Live view of revenue, sessions delivered, dogs supported, giving percentage. Motivational surges. Your empire metrics.</p>
            <Link to="/dashboard" className="text-gold font-bold text-lg">View Impact →</Link>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Visual Wealth Engine</h3>
            <p className="mb-4">Monetize dachshund & farm content via stock, social, merch. Automated pipelines for royalties into the empire.</p>
            <Link to="/visuals" className="text-gold font-bold text-lg">Explore Visuals →</Link>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold/20">
            <h3 className="text-3xl font-bold mb-4 text-gold">Giving Funnel</h3>
            <p className="mb-4">Every purchase routes a portion to dog welfare, rescues, and access to therapy. Conscious wealth that compounds.</p>
            <p className="text-gold font-bold">Built-in on every offer</p>
          </div>
        </div>
      </section>

      <footer className="bg-forest text-cream text-center py-12">
        <p className="text-xl">© 2026 Sausage Therapy / Forevermore Farm / Noosa Dachshunds</p>
        <p>Led by Emily Blue Richards. Payments via Stripe to CommBank. Giving-first empire.</p>
      </footer>
    </div>
  );
}