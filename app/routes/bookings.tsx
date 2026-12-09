export default function Bookings() {
  return (
    <div className="min-h-screen bg-cream text-forest p-8">
      <h1 className="text-5xl font-serif mb-8">Book Therapy Sausages</h1>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Individual Session</h2>
          <p className="text-3xl text-gold font-bold mb-4">From $150</p>
          <p className="mb-6">45-60 min with the pack. NDIS-friendly.</p>
          <a href="mailto:emilybluerichards@gmail.com?subject=Book Individual Session" className="bg-gold text-forest px-6 py-3 rounded-full font-bold">Request Booking</a>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Corporate / Group</h2>
          <p className="text-3xl text-gold font-bold mb-4">From $450</p>
          <p className="mb-6">Team days, events, stress reduction that works.</p>
          <a href="mailto:emilybluerichards@gmail.com?subject=Book Corporate Event" className="bg-gold text-forest px-6 py-3 rounded-full font-bold">Enquire</a>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Mobile Coaster</h2>
          <p className="text-3xl text-gold font-bold mb-4">Custom</p>
          <p className="mb-6">Toyota Coaster wellness experiences.</p>
          <a href="mailto:emilybluerichards@gmail.com?subject=Mobile Coaster Enquiry" className="bg-gold text-forest px-6 py-3 rounded-full font-bold">Enquire</a>
        </div>
      </div>
    </div>
  );
}