'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const disease = searchParams.get('disease') || 'Unknown Condition';
  const risk = searchParams.get('risk') || 'Low';

  // Determine styling and guidance based on risk level
  let themeColor = 'blue';
  let guidanceTitle = 'General Guidance';
  let guidanceText = '';
  let ActionButton = null;

  if (risk === 'High') {
    themeColor = 'red';
    guidanceTitle = 'Emergency Alert';
    guidanceText = 'Our AI detects symptoms consistent with a severe condition. Please visit an emergency room immediately.';
    ActionButton = () => (
      <Link href="/emergency" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 transition animate-pulse">
        Find Emergency Services
      </Link>
    );
  } else if (risk === 'Medium') {
    themeColor = 'orange';
    guidanceTitle = 'Consultation Suggested';
    guidanceText = 'Your symptoms suggest a condition that requires medical evaluation. Please book a teleconsultation or visit a local clinic.';
    ActionButton = () => (
      <Link href="/education" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-orange-600 hover:bg-orange-700 transition">
        View Nearest Clinics
      </Link>
    );
  } else {
    themeColor = 'green';
    guidanceTitle = 'Home Remedies';
    guidanceText = 'Your symptoms suggest a mild condition. Keep hydrated, rest well, and monitor your symptoms. Consider standard home remedies.';
    ActionButton = () => (
      <Link href="/education" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 transition">
        Explore Home Remedies
      </Link>
    );
  }

  // Dynamic Tailwind Classes
  const gradientStyles = {
    red: 'from-red-600 to-rose-500',
    orange: 'from-orange-500 to-amber-500',
    green: 'from-green-500 to-emerald-500',
    blue: 'from-blue-600 to-teal-500',
  };

  const currentGradient = gradientStyles[themeColor];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl overflow-hidden mb-8 border border-gray-100">
        
        {/* Header Section */}
        <div className={`bg-gradient-to-r ${currentGradient} p-10 text-white text-center`}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-1 opacity-90">AI Prediction</h2>
          <h1 className="text-4xl font-bold mb-4">{disease}</h1>
          <div className="inline-block px-4 py-1 rounded-full bg-black/20 font-medium text-sm backdrop-blur-md">
            Risk Level: {risk}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-10 space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{guidanceTitle}</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              {guidanceText}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-blue-900 font-medium">
              Disclaimer: This result is powered by an AI model and should not be treated as a definitive medical diagnosis. For accurate medical evaluation, please consult a qualified healthcare professional.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center">
            {ActionButton && <ActionButton />}
            <Link href="/symptom-checker" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-full shadow-sm text-gray-700 bg-white hover:bg-gray-50 transition">
              Check New Symptoms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
