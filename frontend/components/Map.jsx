'use client';

export default function Map({ type }) {
  // If we had a Google Maps API key, we would use @react-google-maps/api
  // For now, let's render a visually appealing placeholder or an iframe if possible.

  const mapQuery = type === 'pharmacy' ? 'pharmacy near me' : 'hospitals near me';

  return (
    <div className="w-full h-96 bg-gray-200 rounded-2xl overflow-hidden relative shadow-inner border border-gray-300">
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0 }}
        src={`https://maps.google.com/maps?&q=${encodeURIComponent(mapQuery)}&output=embed`}
        allowFullScreen
      ></iframe>
      {/* Optional: Overlay if API isn't working */}
    </div>
  );
}
