'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Lozinke se ne poklapaju!');
      return;
    }
    // Ovde će kasnije ići logika za slanje podataka na backend
    console.log('Podaci za registraciju:', formData);
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#FFE5EC]/30 flex items-center justify-center px-4 py-12">
      {/* Glavna kartica - malo šira (max-w-lg) zbog više polja */}
      <div className="w-full max-w-lg bg-white rounded-3xl border border-[#FFC2D1] shadow-md p-8 sm:p-10">
        
        {/* Naslov i podnaslov */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#FB6F92] tracking-wide">
            Kreirajte nalog
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Unesite podatke za bržu porudžbinu i čuvanje vaših planera
          </p>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Ime i prezime */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-[#FB6F92] mb-1">
              Ime i prezime
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Ana Petrović"
              className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
            />
          </div>

          {/* Email i Telefon u dva stupca na većim ekranima */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Email adresa
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="ana@primer.com"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Telefon
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="060 123 4567"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>
          </div>

          {/* Adresa stanovanja */}
          <div>
            <label htmlFor="address" className="block text-sm font-semibold text-[#FB6F92] mb-1">
              Adresa stanovanja
            </label>
            <input
              id="address"
              name="address"
              type="text"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Bulevar kralja Aleksandra 12"
              className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
            />
          </div>

          {/* Grad i Poštanski broj u dva stupca */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="city" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Grad
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="Beograd"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>

            <div>
              <label htmlFor="postalCode" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Poštanski broj
              </label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                required
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="11000"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>
          </div>

          {/* Lozinka i Potvrda lozinke */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Lozinka
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#FB6F92] mb-1">
                Potvrdite lozinku
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-2xl border border-[#FFC2D1] bg-[#FFE5EC]/20 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1] transition-all"
              />
            </div>
          </div>

          {/* Dugme za registraciju */}
          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer mt-4"
          >
            Registruj se
          </button>
        </form>

        {/* Link za povratak na prijavu */}
        <div className="mt-6 pt-5 border-t border-[#FFE5EC] text-center">
          <p className="text-sm text-gray-500">
            Već imate nalog?{' '}
            <Link 
              href="/login" 
              className="font-semibold text-[#FB6F92] hover:text-[#FF8FAB] transition-colors"
            >
              Prijavite se
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
