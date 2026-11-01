// src/app/cart/page.tsx
'use client';

import Navbar from '../components/Navbar';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, totalAmount } = useCart();

  return (
    <div className="min-h-screen bg-[#FFE5EC] flex flex-col text-gray-800">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        <h1 className="text-3xl font-extrabold text-[#FDFBF7] mb-8 drop-shadow-sm">
          Vaša korpa ({cart.length})
        </h1>

        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-[#FFC2D1] space-y-6">
          
          {/* Ako je korpa prazna */}
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="text-5xl">🛍️</div>
              <h2 className="text-2xl font-bold text-[#FB6F92]">Vaša korpa je trenutno prazna</h2>
              <p className="text-gray-600">Niste dodali nijedan planer. Započnite dizajniranje svog unikatnog planera!</p>
              <div className="pt-4">
                <Link 
                  href="/configure" 
                  className="inline-block px-8 py-3.5 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-bold transition-all shadow-md"
                >
                  Dizajniraj planer ✨
                </Link>
              </div>
            </div>
          ) : (
            /* Ako ima stavki u korpi */
            <>
              <div className="space-y-4 divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div 
                        style={{ backgroundColor: item.config.coverColor }}
                        className="w-16 h-20 rounded-xl shadow-xs flex-shrink-0 border border-black/10 flex items-center justify-center font-bold text-xs text-gray-800"
                      >
                        {item.config.size}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Personalizovani planer ({item.config.size})</h3>
                        <p className="text-xs text-gray-500 mt-1">Tekst na korici: &quot;{item.config.customText || 'Bez teksta'}&quot;</p>
                        <p className="text-xs text-gray-500">Raspored: {item.config.layout === 'weekly' ? 'Nedeljni' : 'Dnevni'}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="text-lg font-extrabold text-[#FB6F92]">{item.config.totalPrice.toFixed(2)} €</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs font-bold text-red-500 hover:text-red-700 bg-red-50 px-3 py-1.5 rounded-lg transition-all"
                      >
                        Ukloni
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Ukupan iznos */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                <span className="font-semibold text-gray-700">Ukupno za naplatu:</span>
                <span className="text-2xl font-extrabold text-[#FB6F92]">{totalAmount.toFixed(2)} €</span>
              </div>

              {/* Dugmad za akciju */}
              <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-gray-100 gap-4">
                <Link 
                  href="/configure" 
                  className="text-sm font-semibold text-[#FB6F92] hover:underline"
                >
                  + Dodaj još jedan planer
                </Link>

                <Link 
                  href="/checkout" 
                  className="w-full sm:w-auto px-9 py-3.5 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-bold transition-all shadow-md text-center"
                >
                  Idi na naplatu ✨
                </Link>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}