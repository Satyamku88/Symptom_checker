'use client';

import Map from '../../components/Map';
import { useState } from 'react';

export default function EmergencyPage() {
  const [sosSent, setSosSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSos = async () => {
    if (loading) return;
    
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      try {
        const response = await fetch("/api/sos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: "+916202361088",
            lat,
            lng,
          }),
        });

        const data = await response.json();
        
        if (data.success) {
          setSosSent(true);
          alert("Emergency alert sent successfully to near by hospital via SMS and Voice Call!");
          setTimeout(() => setSosSent(false), 5000);
        } else {
          alert("Failed to connect to Twilio. Make sure environment variables are configured.");
        }
      } catch (err) {
        alert("An error occurred connecting to the SOS API.");
      } finally {
        setLoading(false);
      }
    }, () => {
      alert("Unable to fetch your location for the SOS alert.");
      setLoading(false);
    });
  };

  return (
    <div className="min-h-screen bg-red-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-red-700 tracking-tight sm:text-5xl mb-4">
            Emergency Assistance
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-red-600/80">
            If you are experiencing a life-threatening emergency, call your local ambulance or emergency services immediately.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Action Panel */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                 </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">SOS Alert</h3>
              <p className="text-gray-500 mb-8">Send an immediate alert with your location to registered emergency contacts.</p>
              
              <button 
                onClick={handleSos}
                disabled={loading}
                className={`w-full py-4 px-6 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 disabled:opacity-75 disabled:transform-none ${sosSent ? 'bg-green-500 text-white shadow-green-500/50' : 'bg-red-600 text-white shadow-red-500/50 hover:bg-red-700'}`}
              >
                {loading ? 'Locating...' : (sosSent ? 'SOS Sent!' : 'Trigger SOS Alert')}
              </button>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-red-100">
               <h4 className="font-bold text-lg text-gray-900 mb-4">Quick Dial Numbers</h4>
               <ul className="space-y-4">
                  <li className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                     <span className="font-medium text-gray-700">Ambulance</span>
                     <span className="font-bold text-red-600 text-xl tracking-wider">108</span>
                  </li>
                  <li className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                     <span className="font-medium text-gray-700">Police</span>
                     <span className="font-bold text-red-600 text-xl tracking-wider">100</span>
                  </li>
               </ul>
            </div>
          </div>

          {/* Map Panel */}
          <div className="md:col-span-2">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nearby Medical Facilities</h3>
              
              <div className="mb-6 flex space-x-4">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium shadow-sm">Hospitals</button>
                <button className="px-6 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full font-medium transition">Pharmacies</button>
              </div>

              <Map type="hospital" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
