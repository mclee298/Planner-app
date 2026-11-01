// src/app/checkout/page.tsx
'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { clearCart, totalAmount, cart } = useCart();
  const router = useRouter();

  // Stanje da li je korisnik izabrao gostujuću kupovinu ili prijavu
  const [isGuest, setIsGuest] = useState<boolean>(true);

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
    <div className="min-h-screen bg-[#FFE5EC] flex flex-col text-gray-800">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        <h1 className="text-3xl font-extrabold text-[#FDFBF7] mb-8 drop-shadow-sm">
          Završetak porudžbine (Checkout)
        </h1>

        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-[#FFC2D1] space-y-8">
          
          {/* Prikaz ukupnog iznosa porudžbine pre naplate */}
          <div className="bg-[#FFE5EC]/40 p-4 rounded-2xl border border-[#FFC2D1] flex justify-between items-center">
            <span className="font-semibold text-gray-700">Ukupno za uplatu ({cart.length} planera):</span>
            <span className="text-xl font-extrabold text-[#FB6F92]">{totalAmount.toFixed(2)} €</span>
          </div>

          {/* Izbor načina kupovine (Gost vs Nalog) */}
          <div className="flex bg-[#FFE5EC]/50 p-1.5 rounded-2xl border border-[#FFC2D1]">
            <button
              type="button"
              onClick={() => setIsGuest(true)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${isGuest ? 'bg-white text-[#FB6F92] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Kupi kao gost
            </button>
            <button
              type="button"
              onClick={() => setIsGuest(false)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${!isGuest ? 'bg-white text-[#FB6F92] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Prijavi se na nalog
            </button>
          </div>

          {!isGuest ? (
            <div className="p-6 bg-[#FFE5EC]/30 rounded-2xl border border-[#FFC2D1] text-center space-y-3">
              <p className="text-sm text-gray-700">Prijavite se da bi se Vaši podaci automatski učitali iz profila.</p>
              <button 
                type="button"
                onClick={() => alert("Simulacija otvaranja prozora za prijavu.")}
                className="px-6 py-2.5 rounded-full bg-[#FB6F92] text-white font-bold text-sm shadow-sm"
              >
                Prijavi se odmah
              </button>
            </div>
          ) : (
            /* Forma za gosta (CustomerInfo polja) */
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              <h3 className="text-lg font-bold text-[#FB6F92]">Podaci za dostavu</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Ime i prezime</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ana Anić"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Email adresa</label>
                  <input 
                    type="email" 
                    required
                    placeholder="ana@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Adresa stanovanja</label>
                <input 
                  type="text" 
                  required
                  placeholder="Bulevar Kralja Aleksandra 73"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Grad</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Beograd"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Poštanski broj</label>
                  <input 
                    type="text" 
                    required
                    placeholder="11000"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Telefon (opciono)</label>
                  <input 
                    type="text" 
                    placeholder="+381 60 123456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end">
                <button 
                  type="submit"
                  className="px-9 py-4 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-bold transition-all shadow-md"
                >
                  Potvrdi porudžbinu ✨
                </button>
              </div>
            </form>
          )}

        </div>
      </main>
    </div>
  );
}