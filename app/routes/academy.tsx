import { Link } from "@remix-run/react";

export default function Academy() {
  return (
    <div className="min-h-screen bg-cream text-forest p-8">
      <h1 className="text-5xl font-serif mb-8">Digital Academy</h1>
      <p className="text-2xl mb-8">Foundations of Dachshund-Assisted Therapy — self-paced, practical, giving-first.</p>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Foundations Course</h2>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Ethics & animal welfare in therapy</li>
            <li>Dachshund temperament & handling</li>
            <li>Session facilitation basics</li>
            <li>NDIS & corporate pathways</li>
            <li>Impact measurement</li>
          </ul>
          <a href="https://pjrxp1-t0.myshopify.com" className="bg-gold text-forest px-6 py-3 rounded-full font-bold">Enroll $197</a>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Practitioner Pathway</h2>
          <p className="mb-4">Advanced modules + community access. Lifetime updates.</p>
          <a href="https://pjrxp1-t0.myshopify.com" className="bg-gold text-forest px-6 py-3 rounded-full font-bold">Join $497</a>
        </div>
      </div>
      <Link to="/" className="mt-12 inline-block text-gold">← Back to Empire</Link>
    </div>
  );
}