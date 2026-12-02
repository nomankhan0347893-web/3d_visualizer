import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon, Cog6ToothIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export default function TopNav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-[var(--spacing-container-padding)] py-4 bg-white/5 backdrop-blur-xl border-b border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
      <Link to="/" className="text-3xl font-bold text-[var(--color-primary-fixed)] drop-shadow-[0_0_8px_rgba(0,220,229,0.5)] tracking-tight">
        MoleculeLens
      </Link>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-[var(--color-primary-fixed)] border-b-2 border-[var(--color-primary-fixed)] pb-1 text-sm font-semibold transition-all">Simulations</a>
        <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] hover:drop-shadow-[0_0_10px_rgba(0,220,229,0.8)] text-sm font-semibold transition-all">Library</a>
        <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] hover:drop-shadow-[0_0_10px_rgba(0,220,229,0.8)] text-sm font-semibold transition-all">Analysis</a>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden sm:block group">
          <input 
            type="text" 
            placeholder="Quick Search" 
            className="bg-white/5 border border-white/10 rounded-full pl-4 pr-10 py-1.5 text-sm focus:outline-none focus:border-[var(--color-primary-fixed)] w-48 transition-all group-hover:border-white/20"
          />
          <MagnifyingGlassIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-on-surface-variant)]" />
        </div>
        <div className="flex gap-4">
          <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-all active:scale-95 duration-200">
            <Cog6ToothIcon className="w-6 h-6" />
          </button>
          <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-all active:scale-95 duration-200">
            <UserCircleIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
