// src/app/page.tsx
import Navbar from './components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFE5EC] flex flex-col text-gray-800">
      {/* Navigacija */}
      <Navbar />

      {/* Hero sekcija */}
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-3xl text-center space-y-6">
          <span className="inline-block bg-[#FFC2D1] text-[#FB6F92] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Personalizovani rokovnici & planeri
          </span>

          {/* Glavni naslov */}
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#FDFBF7] leading-tight drop-shadow-sm">
            Kreiraj planer po <span className="text-[#FB6F92]">svojoj meri</span>
          </h1>

          {/* Opis u istoj boji */}
          <p className="text-lg text-[#FB6F92] font-medium max-w-2xl mx-auto">
            Tvoj savršeni organizator čeka na tebe. Izaberi dizajn korica, prilagodi unutrašnjost i unesi inspiraciju u svoju svakodnevicu.
          </p>

          <div className="pt-4">
            <Link 
              href="/configure" 
              className="inline-block bg-[#FF8FAB] hover:bg-[#FB6F92] text-white font-bold px-9 py-4 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Kreiraj svoj dizajn ✨
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}