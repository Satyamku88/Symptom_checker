'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function EducationPage() {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      // Mock Data Fallback in case Supabase isn't configured
      const mockData = [
        { id: 1, title: 'Maternal Care Basics', category: 'Maternal Care', description: 'Proper nutrition and regular check-ups are essential during pregnancy. Ensure sufficient iron intake and seek medical consultation for any severe discomfort phase.' },
        { id: 2, title: 'Newborn Care Checklist', category: 'Newborn Care', description: 'Keep the newborn warm. Breastfeed frequently as it contains essential antibodies. Wash hands thoroughly before handling the baby to prevent simple infections.' },
        { id: 3, title: 'Basic Hygiene Practices', category: 'Hygiene', description: 'Wash hands with soap and water before meals and after using the restroom to prevent disease transmission like cholera or diarrhea.' },
        { id: 4, title: 'Standard Vaccination Schedule', category: 'Vaccination', description: 'Ensure children receive polio, measles, and rotavirus vaccines per health guidelines starting from the first month of birth.' }
      ];

      try {
        const { data, error } = await supabase.from('health_content').select('*');
        if (error || !data || data.length === 0) {
           setContent(mockData);
        } else {
           setContent(data);
        }
      } catch (err) {
        setContent(mockData);
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight sm:text-5xl mb-4">
            Health & Educational Library
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500">
            Trusted health information tailored for rural communities. Empower yourself with basic medical knowledge.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {content.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow overflow-hidden group">
                <div className="h-2 w-full bg-gradient-to-r from-teal-400 to-blue-500"></div>
                <div className="p-8">
                  <div className="uppercase tracking-wide text-sm text-teal-600 font-semibold mb-2">
                    {item.category}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
