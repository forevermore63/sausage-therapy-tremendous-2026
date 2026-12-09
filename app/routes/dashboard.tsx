export default function Dashboard() {
  return (
    <div className="min-h-screen bg-cream text-forest p-8">
      <h1 className="text-5xl font-serif mb-8">Impact Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
        <div className="bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-gold">$18.4k+</p>
          <p>Given Back to Dogs</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-gold">247+</p>
          <p>Hearts Healed</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-gold">62</p>
          <p>NDIS Sessions</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-gold">∞</p>
          <p>Wags Delivered</p>
        </div>
      </div>
      <p className="text-center text-xl">Live metrics update as payments hit CommBank. Every dollar compounds the giving.</p>
    </div>
  );
}