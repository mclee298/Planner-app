'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { clearCart, totalAmount, cart } = useCart();
  const router = useRouter();

  // Forma za podatke o kupcu (bazirana na CustomerInfo interfejsu)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      alert("Vaša korpa je prazna!");
      router.push('/cart');
      return;
    }

    clearCart(); // Pražnjenje korpe nakon uspešne porudžbine
    alert("Uspešno ste poslali porudžbinu! Hvala vam.");
    router.push('/cart'); // Preusmeravanje na stranicu korpe (koja će sada biti prazna)
  };

  return (
    <div className="min-h-screen bg-[#FFE5EC]/20 flex flex-col text-gray-800">
      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        <h1 className="text-3xl font-extrabold text-[#FB6F92] mb-8">
          Završetak porudžbine
        </h1>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#FFC2D1] space-y-6">
          
          {/* Prikaz ukupnog iznosa porudžbine pre naplate */}
          <div className="bg-[#FFE5EC]/40 p-4 rounded-2xl border border-[#FFC2D1] flex justify-between items-center">
            <span className="font-semibold text-gray-700">
              Ukupno za uplatu ({cart.length} planera):
            </span>
            <span className="text-xl font-extrabold text-[#FB6F92]">
              {totalAmount.toFixed(2)} €
            </span>
          </div>

          {/* Baner za brzu prijavu postojećih korisnika */}
          <div className="bg-[#FFE5EC]/25 px-5 py-3.5 rounded-2xl border border-[#FFC2D1] flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-gray-700">
              Da li već imate nalog?{' '}
              <Link 
                href="/login" 
                className="font-bold text-[#FB6F92] hover:text-[#FF8FAB] underline underline-offset-2 transition-colors"
              >
                Prijavite se!
              </Link>
            </p>
            <span className="text-xs text-gray-500">
              Brža kupovina uz sačuvanu adresu
            </span>
          </div>

          {/* Forma za podatke o dostavi */}
          <form onSubmit={handleSubmitOrder} className="space-y-6 pt-2">
            <h3 className="text-lg font-bold text-[#FB6F92]">Podaci za dostavu</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  Ime i prezime
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Ana Anić"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  Email adresa
                </label>
                <input 
                  type="email" 
                  required
                  placeholder="ana@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                Adresa stanovanja
              </label>
              <input 
                type="text" 
                required
                placeholder="Bulevar Kralja Aleksandra 73"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  Grad
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Beograd"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  Poštanski broj
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="11000"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  Telefon (opciono)
                </label>
                <input 
                  type="text" 
                  placeholder="+381 60 123456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#FFC2D1] focus:outline-none focus:border-[#FB6F92] focus:ring-2 focus:ring-[#FFC2D1]/50 bg-white transition-all"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#FFE5EC] flex justify-end">
              <button 
                type="submit"
                className="px-9 py-4 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-bold transition-all shadow-md cursor-pointer"
              >
                Potvrdi porudžbinu 
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
}
