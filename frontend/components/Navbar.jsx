'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Navbar() {
  const [session, setSession] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm fixed w-full z-50 transition-all border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent transform hover:scale-105 transition-transform" onClick={() => setIsMobileMenuOpen(false)}>
              RuralHealth AI
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 lg:space-x-12 items-center">
            <Link href="/symptom-checker" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Symptom Checker</Link>
            <Link href="/education" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Health Library</Link>
            {session && (
               <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Dashboard</Link>
            )}
            <Link href="/emergency" className="text-red-600 hover:text-red-700 font-semibold transition-colors flex items-center gap-1 group">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping group-hover:animate-none"></span> Emergency
            </Link>
          </div>
          
          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                       {session.user?.email?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden lg:block overflow-hidden text-ellipsis max-w-[120px]">{session.user?.email}</span>
                 </div>
                 <button onClick={handleLogout} className="text-gray-600 font-medium hover:text-red-600 transition-colors text-sm">
                   Logout
                 </button>
              </div>
            ) : (
              <>
                 <Link href="/login" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">Log in</Link>
                 <Link href="/register" className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">Sign up</Link>
              </>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-4 shadow-lg absolute w-full left-0">
          <div className="flex flex-col space-y-4 pt-4">
            <Link href="/symptom-checker" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-medium text-lg">Symptom Checker</Link>
            <Link href="/education" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-medium text-lg">Health Library</Link>
            {session && (
              <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-medium text-lg">Dashboard</Link>
            )}
            <Link href="/emergency" onClick={() => setIsMobileMenuOpen(false)} className="block text-red-600 hover:text-red-700 font-semibold text-lg flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-red-500"></span> Emergency
            </Link>
          </div>
          
          <div className="border-t border-gray-100 pt-4 mt-4">
            {session ? (
              <div className="flex flex-col space-y-4">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                      {session.user?.email?.charAt(0).toUpperCase() || 'U'}
                   </div>
                   <span className="text-gray-700 font-medium truncate">{session.user?.email}</span>
                </div>
                <button onClick={handleLogout} className="text-left text-red-600 font-medium text-lg w-full">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-4">
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 font-medium text-lg text-center py-2 border border-gray-200 rounded-xl">Log in</Link>
                <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="block bg-blue-600 text-white font-medium text-lg text-center py-2 rounded-xl">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
