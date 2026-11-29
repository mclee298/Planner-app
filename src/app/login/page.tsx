'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ovde će kasnije ići logika za slanje podataka na backend/autentifikaciju
    console.log('Podaci za prijavu:', { email, password });
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#FFE5EC]/30 flex items-center justify-center px-4 py-12">
      {/* Glavna kartica */}
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#FFC2D1] shadow-md p-8 sm:p-10">
        
        {/* Naslov i podnaslov */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#FB6F92] tracking-wide">
            Dobrodošli nazad
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Prijavite se da biste nastavili sa kreiranjem svog planera
          </p>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email polje */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-semibold text-[#FB6F92] mb-1.5"
            >
              Email adresa
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ime@primer.com"
              className="w-full px-4 py-3 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
            />
          </div>

          {/* Password polje */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold text-[#FB6F92]"
              >
                Lozinka
              </label>
              <Link 
                href="/forgot-password" 
                className="text-xs font-medium text-[#FF8FAB] hover:text-[#FB6F92] transition-colors"
              >
                Zaboravili ste lozinku?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
            />
          </div>

          {/* Dugme za prijavu */}
          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer mt-2"
          >
            Prijavi se
          </button>
        </form>

        {/* Link ka registraciji */}
        <div className="mt-8 pt-6 border-t border-[#FFE5EC] text-center">
          <p className="text-sm text-gray-500">
            Nemate nalog?{' '}
            <Link 
              href="/register" 
              className="font-semibold text-[#FB6F92] hover:text-[#FF8FAB] transition-colors"
            >
              Registrujte se
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
