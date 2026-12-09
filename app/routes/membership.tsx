import { Link } from "@remix-run/react";

export default function Membership() {
  return (
    <div className="min-h-screen bg-cream text-forest p-8">
      <h1 className="text-5xl font-serif mb-8">Perpetual Inner Circle</h1>
      <div className="max-w-3xl bg-white p-10 rounded-3xl shadow-xl mx-auto">
        <h2 className="text-4xl font-bold text-gold mb-6">$47 / month</h2>
        <ul className="space-y-3 text-xl mb-8">
          <li>✓ Monthly live dachshund wisdom & Q&A</li>
          <li>✓ Full resource library (guides, scripts, checklists)</li>
          <li>✓ Priority booking for sessions & events</li>
          <li>✓ Impact reports & giving updates</li>
          <li>✓ Community access</li>
          <li>✓ Cancel anytime — payments to CommBank via Stripe</li>
        </ul>
        <a href="https://pjrxp1-t0.myshopify.com" className="bg-gold text-forest px-10 py-4 rounded-full text-2xl font-bold">Join Now</a>
      </div>
      <Link to="/" className="mt-12 block text-center text-gold">← Back</Link>
    </div>
  );
}