// src/app/configure/page.tsx
'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import { PlannerConfiguration } from '../types/planner';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';

export default function ConfigurePage() {
  const { addToCart } = useCart();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState<number>(1);

  const initialConfig: PlannerConfiguration = {
    size: 'A5',
    coverType: 'hardcover',
    coverColor: '#FF8FAB', // Početna pastelna boja korica
    customText: '',
    layout: 'weekly',
    selectedAddons: [],
    totalPrice: 25.00,
  };

  const [config, setConfig] = useState<PlannerConfiguration>(initialConfig);

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Funkcija za potvrdu i dodavanje u korpu
  const handleAddToCart = () => {
    addToCart(config);
    alert("Planer je uspešno dodat u korpu!");
    setConfig(initialConfig); // Resetuje konfiguraciju na početnu
    setCurrentStep(1); // Vraća korisnika na prvi korak
    router.push('/cart'); // Opciono preusmerava na korpu
  };

  // Dostupne boje za korice (inspirisane našom paletom)
  const coverColors = [
    { name: 'Soft Blush', hex: '#FFE5EC' },
    { name: 'Pastel Pink', hex: '#FFC2D1' },
    { name: 'Cherry Blossom', hex: '#FFB3C6' },
    { name: 'Cotton Candy', hex: '#FF8FAB' },
    { name: 'Petal Rouge', hex: '#FB6F92' },
  ];

  return (
    <div className="min-h-screen bg-[#FFE5EC] flex flex-col text-gray-800">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        {/* Naslov i indikator koraka */}
        <div className="text-center mb-10">
          <span className="bg-[#FFC2D1] text-[#FB6F92] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Korak {currentStep} od 5
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#FDFBF7] mt-3 drop-shadow-sm">
            {currentStep === 1 && "Izaberi format i povez"}
            {currentStep === 2 && "Dizajniraj korice i unesi tekst"}
            {currentStep === 3 && "Izaberi unutrašnji raspored stranica"}
            {currentStep === 4 && "Dodatni dodaci (Add-ons)"}
            {currentStep === 5 && "Pregled porudžbine"}
          </h1>
        </div>

        {/* Glavni kontejner: Levo opcije, Desno Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LIJEVA STRANA: Opcije (zauzima 2 kolone) */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-[#FFC2D1] space-y-6">
            
            {/* KORAK 1: Veličina i povez */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#FB6F92]">Veličina planera</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setConfig({ ...config, size: 'A5' })}
                    className={`p-5 rounded-2xl border-2 font-semibold text-left transition-all ${config.size === 'A5' ? 'border-[#FB6F92] bg-[#FFE5EC]/50 shadow-sm' : 'border-gray-200 bg-white hover:border-[#FFB3C6]'}`}
                  >
                    <div className="font-bold text-gray-900">Format A5</div>
                    <div className="text-xs text-gray-500 mt-1">14.8 x 21 cm (Idealno za tašnu)</div>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setConfig({ ...config, size: 'A4' })}
                    className={`p-5 rounded-2xl border-2 font-semibold text-left transition-all ${config.size === 'A4' ? 'border-[#FB6F92] bg-[#FFE5EC]/50 shadow-sm' : 'border-gray-200 bg-white hover:border-[#FFB3C6]'}`}
                  >
                    <div className="font-bold text-gray-900">Format A4</div>
                    <div className="text-xs text-gray-500 mt-1">21 x 29.7 cm (Veliki radni prostor)</div>
                  </button>
                </div>
              </div>
            )}

            {/* KORAK 2: Korice (Boja i Tekst) */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#FB6F92] mb-3">Izaberi boju korica</h3>
                  <div className="flex space-x-4">
                    {coverColors.map((color) => (
                      <button
                        key={color.hex}
                        type="button"
                        onClick={() => setConfig({ ...config, coverColor: color.hex })}
                        style={{ backgroundColor: color.hex }}
                        className={`w-10 h-10 rounded-full border-2 transition-transform ${config.coverColor === color.hex ? 'border-gray-800 scale-110 shadow-md' : 'border-white hover:scale-105'}`}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#FB6F92]">Tekst na koricama</h3>
                  <input 
                    type="text" 
                    placeholder="Unesi ime ili naslov (npr. Moja godina 2027)"
                    value={config.customText}
                    onChange={(e) => setConfig({ ...config, customText: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FB6F92] bg-white text-gray-800"
                  />
                </div>
              </div>
            )}

            {/* KORAK 3: Unutrašnji raspored */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#FB6F92]">Raspored unutrašnjih stranica</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Nedeljni raspored kartica */}
                  <div 
                    onClick={() => setConfig({ ...config, layout: 'weekly' })}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${config.layout === 'weekly' ? 'border-[#FB6F92] bg-[#FFE5EC]/50 shadow-sm' : 'border-gray-200 bg-white hover:border-[#FFB3C6]'}`}
                  >
                    <div className="h-28 bg-[#FFE5EC] rounded-xl mb-3 flex flex-col justify-between p-3 border border-[#FFC2D1]">
                      <div className="w-1/2 h-3 bg-[#FB6F92]/40 rounded"></div>
                      <div className="grid grid-cols-7 gap-1 h-12">
                        {[...Array(7)].map((_, i) => (
                          <div key={i} className="bg-white rounded-sm"></div>
                        ))}
                      </div>
                    </div>
                    <h4 className="font-bold text-gray-900">Nedeljni pregled</h4>
                    <p className="text-xs text-gray-500">Cela nedelja na dve strane. Pregledno i jednostavno.</p>
                  </div>

                  {/* Dnevni raspored kartica */}
                  <div 
                    onClick={() => setConfig({ ...config, layout: 'daily' })}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${config.layout === 'daily' ? 'border-[#FB6F92] bg-[#FFE5EC]/50 shadow-sm' : 'border-gray-200 bg-white hover:border-[#FFB3C6]'}`}
                  >
                    <div className="h-28 bg-[#FFE5EC] rounded-xl mb-3 flex flex-col justify-between p-3 border border-[#FFC2D1]">
                      <div className="w-3/4 h-3 bg-[#FB6F92]/40 rounded"></div>
                      <div className="space-y-1">
                        <div className="w-full h-2 bg-white rounded-sm"></div>
                        <div className="w-full h-2 bg-white rounded-sm"></div>
                        <div className="w-2/3 h-2 bg-white rounded-sm"></div>
                      </div>
                    </div>
                    <h4 className="font-bold text-gray-900">Dnevni pregled</h4>
                    <p className="text-xs text-gray-500">Jedna stranica za svaki dan. Detaljno planiranje obaveza.</p>
                  </div>

                </div>
              </div>
            )}

            {/* KORAK 4: Dodaci */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#FB6F92]">Izaberi dodatke</h3>
                <p className="text-sm text-gray-600">Uljepšaj svoj planer praktičnim dodacima (opciono).</p>
                <div className="p-4 border border-gray-200 rounded-xl bg-white flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-800">Set nalepnica za organizaciju (+3.00 €)</div>
                    <div className="text-xs text-gray-500">Šarene nalepnice za bitne datume i obaveze</div>
                  </div>
                  <input 
                    type="checkbox" 
                    onChange={(e) => {
                      const newAddons = e.target.checked ? [...config.selectedAddons, 'stickers'] : config.selectedAddons.filter(a => a !== 'stickers');
                      setConfig({ ...config, selectedAddons: newAddons, totalPrice: e.target.checked ? 28.00 : 25.00 });
                    }}
                    className="w-5 h-5 accent-[#FB6F92]"
                  />
                </div>
              </div>
            )}

            {/* KORAK 5: Pregled */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#FB6F92]">Konačni pregled izbora</h3>
                <div className="bg-[#FFE5EC]/50 p-6 rounded-2xl space-y-3 text-sm border border-[#FFC2D1]">
                  <p><strong>Format:</strong> {config.size}</p>
                  <p><strong>Tekst na koricama:</strong> {config.customText || "Bez unetog teksta"}</p>
                  <p><strong>Unutrašnji raspored:</strong> {config.layout === 'weekly' ? 'Nedeljni pregled' : 'Dnevni pregled'}</p>
                  <p><strong>Izabrani dodaci:</strong> {config.selectedAddons.length > 0 ? 'Set nalepnica' : 'Nema dodataka'}</p>
                </div>
              </div>
            )}

            {/* Navigaciona dugmad */}
            <div className="flex justify-between pt-6 border-t border-gray-100">
              {currentStep > 1 ? (
                <button 
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-2.5 rounded-full border border-[#FF8FAB] text-[#FB6F92] font-semibold hover:bg-[#FFE5EC] transition-all"
                >
                  Nazad
                </button>
              ) : <div />}

              {currentStep < 5 ? (
                <button 
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-2.5 rounded-full bg-[#FF8FAB] hover:bg-[#FB6F92] text-white font-bold transition-all shadow-sm"
                >
                  Dalje
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={handleAddToCart}
                  className="px-8 py-2.5 rounded-full bg-[#FB6F92] hover:bg-[#FF8FAB] text-white font-bold transition-all shadow-md"
                >
                  Potvrdi i poruči ✨
                </button>
              )}
            </div>

          </div>

          {/* DESNA STRANA: LIVE PREVIEW */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-[#FFC2D1] flex flex-col justify-between shadow-sm sticky top-28">
            <div>
              <h3 className="font-bold text-[#FB6F92] mb-4 text-center">Live Preview</h3>
              
              <div 
                style={{ backgroundColor: config.coverColor }}
                className="w-full h-72 rounded-2xl shadow-md p-6 flex flex-col justify-between transition-colors duration-300 border border-black/10 relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-gray-300/60 border-r border-gray-400/30 flex flex-col justify-around py-3">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="w-3 h-2 bg-gray-500 rounded-sm -ml-1"></div>
                  ))}
                </div>

                <div className="pl-4">
                  <span className="text-xs uppercase tracking-widest text-gray-700 font-bold opacity-70">Planner 2027</span>
                </div>
                
                <div className="pl-4 text-center my-auto">
                  <h2 className="text-xl font-extrabold text-gray-900 tracking-wide drop-shadow-xs break-words">
                    {config.customText || "Tvoje Ime"}
                  </h2>
                </div>

                <div className="pl-4 text-right">
                  <span className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold">PlanerStudio</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-600">Format:</span>
                <span className="text-sm font-bold text-gray-800">{config.size}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-gray-600">Ukupna cijena:</span>
                <span className="text-2xl font-extrabold text-[#FB6F92]">{config.totalPrice.toFixed(2)} €</span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}