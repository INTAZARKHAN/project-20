export default function Services() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-blue-600">Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">Web Development</h3>
          <p className="text-gray-600">Full-stack websites with Next.js 15.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">UI/UX Design</h3>
          <p className="text-gray-600">Modern, clean, and user-friendly designs.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-lg">Consulting</h3>
          <p className="text-gray-600">
            Recommended project structures for global clients.
          </p>
        </div>
      </div>
    </div>
  );
}
