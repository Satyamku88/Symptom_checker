import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate pt-24 overflow-hidden">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-300 to-teal-200 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>

        <div className="py-24 sm:py-32 lg:pb-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
                Democratizing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Healthcare</span> with AI
              </h1>
              <p className="mt-8 text-lg leading-8 text-gray-600 sm:text-xl">
                An intelligent system to help rural communities assess symptoms, discover safe home remedies, and access essential medical services instantly.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-y-4 sm:gap-y-0 sm:gap-x-6">
                <Link href="/symptom-checker" className="w-full sm:w-auto text-center rounded-full bg-gradient-to-r from-blue-600 to-teal-500 px-8 py-4 text-sm font-semibold text-white shadow-lg hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all transform hover:-translate-y-1">
                  Start Symptom Check
                </Link>
                <Link href="/education" className="w-full sm:w-auto text-center py-3 text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition flex justify-center items-center gap-1 group">
                  Explore Health Library <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-16 flow-root sm:mt-24">
              <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                 {/* Decorative Mockup Area */}
                 <div className="rounded-md bg-white border border-gray-100 shadow-2xl p-8 md:p-16 flex flex-col md:flex-row gap-8 items-center justify-center">
                    <div className="flex-1 space-y-6">
                       <h3 className="text-2xl font-bold text-gray-800">Advanced AI Diagnostics</h3>
                       <p className="text-gray-600">Our machine learning models translate your natural descriptions into structured pre-diagnostic guidance, triaging cases from low to high risk.</p>
                       <ul className="space-y-3">
                          <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Instant Analysis</li>
                          <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Risk Stratification</li>
                          <li className="flex items-center gap-3"><span className="text-teal-500">✓</span> Guided Recovery</li>
                       </ul>
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-6 border border-blue-100 flex items-center justify-center min-h-[300px] w-full">
                       {/* Placeholder for an app illustration */}
                       <div className="text-center">
                         <div className="animate-pulse bg-blue-200 h-16 w-16 mx-auto rounded-full mb-4"></div>
                         <div className="h-4 bg-gray-200 w-3/4 mx-auto rounded mb-2"></div>
                         <div className="h-4 bg-gray-200 w-1/2 mx-auto rounded"></div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
          <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-teal-300 to-blue-200 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"></div>
        </div>
      </div>
    </div>
  );
}
