// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full border-b border-[#FFC2D1] bg-[#FFE5EC]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LIJEVA STRANA: Logo i navigacija */}
        <div className="flex items-center space-x-10">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-wide text-[#FB6F92]">
            PlanerStudio
          </Link>

          {/* Linkovi u istoj boji kao "svojoj meri" */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-sm font-semibold text-[#FB6F92] hover:text-[#FF8FAB] transition-colors"
            >
              Početak
            </Link>
            <Link 
              href="/cart" 
              className="text-sm font-semibold text-[#FB6F92] hover:text-[#FF8FAB] transition-colors"
            >
              Korpa
            </Link>
          </nav>
        </div>

        {/* DESNA STRANA: Prijava / Registracija */}
        <div className="flex items-center space-x-4">
          <Link 
            href="/login" 
            className="text-sm font-semibold text-[#FB6F92] hover:text-white bg-white hover:bg-[#FB6F92] px-5 py-2.5 rounded-full border border-[#FF8FAB] transition-all shadow-sm"
          >
            Prijava / Registracija
          </Link>
        </div>

      </div>
    </header>
  );
}