import SymptomForm from '../../components/SymptomForm';
import Link from 'next/link';

export default function SymptomCheckerPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
            AI Symptom Checker
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500">
            Get instant, AI-guided predictions based on your symptoms to help you take the right next steps.
          </p>
        </div>

        <SymptomForm />
        
        <div className="mt-12 text-center text-sm text-gray-400 max-w-2xl mx-auto">
            <p>Our machine learning model uses pattern recognition from historical health data. It does not replace professional medical advice. If you think you may have a medical emergency, call your doctor or emergency services immediately.</p>
        </div>

      </div>
    </div>
  );
}
