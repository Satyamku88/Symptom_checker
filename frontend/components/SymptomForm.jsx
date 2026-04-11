'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { checkSymptoms } from '../lib/api';
import { supabase } from '../lib/supabaseClient';

export default function SymptomForm() {
  const [symptomText, setSymptomText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptomText.trim()) {
      setError('Please describe your symptoms.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Basic extraction: split by comma or spaces for our proof-of-concept
      const symptomsList = symptomText.split(/[\s,]+/).filter(Boolean);
      
      const result = await checkSymptoms(symptomsList);
      
      // Save history to Supabase if the user is authenticated
      if (user) {
        const { error: dbError } = await supabase
          .from('symptom_history')
          .insert([
            {
              user_id: user.id,
              symptoms: symptomsList,
              predicted_disease: result.disease,
              risk_level: result.risk,
            }
          ]);
        
        if (dbError) {
          console.error("Notice: Failed to save to history DB:", dbError);
        }
      }

      // Navigate to results page with query params
      router.push(`/results?disease=${encodeURIComponent(result.disease)}&risk=${encodeURIComponent(result.risk)}`);

    } catch (err) {
      setError('Failed to analyze symptoms. Please make sure the AI server is running.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100/50">
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white opacity-10"></div>
        <h2 className="text-3xl font-bold mb-2 relative z-10">How are you feeling today?</h2>
        <p className="text-blue-50 opacity-90 relative z-10">Describe your symptoms below, and our AI will assist you.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8">
        <div className="mb-6 relative">
          <textarea
            value={symptomText}
            onChange={(e) => setSymptomText(e.target.value)}
            className="w-full text-gray-800 border-b-2 border-gray-200 focus:border-blue-500 focus:ring-0 px-1 py-3 bg-transparent text-lg resize-none outline-none transition-all placeholder-gray-400"
            rows="3"
            placeholder="e.g. I have a headache, fever, and a sore throat..."
          ></textarea>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-start gap-3">
             <div className="mt-0.5">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
               </svg>
             </div>
             <div>{error}</div>
          </div>
        )}

        <div className="mt-8 text-xs text-gray-500 mb-6 flex items-start">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-yellow-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <p>This is not a medical diagnosis. This is AI-based guidance only. If this is an emergency, please call your local emergency number immediately.</p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center py-4 px-6 rounded-2xl text-white font-semibold text-lg bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 shadow-lg shadow-blue-500/30 transform hover:-translate-y-1 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Symptoms...
            </>
          ) : (
            'Analyze Symptoms'
          )}
        </button>
      </form>
    </div>
  );
}
