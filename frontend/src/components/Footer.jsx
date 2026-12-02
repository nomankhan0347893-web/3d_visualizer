export default function Footer() {
  return (
    <footer className="relative py-20 px-[var(--spacing-container-padding)] border-t border-white/10 overflow-hidden mt-auto">
      <div className="absolute inset-0 bg-[var(--color-primary-fixed)]/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        <div className="text-center md:text-left">
          <div className="text-2xl font-bold text-[var(--color-primary-fixed)] mb-4 tracking-tight">MoleculeLens</div>
          <p className="text-[var(--color-on-surface-variant)] text-sm max-w-sm">
            The world's most advanced molecular visualization platform for researchers, educators, and the curious.
          </p>
        </div>
        
        <div className="flex gap-12 text-sm">
          <div className="flex flex-col gap-3">
            <span className="text-[var(--color-primary)] font-bold uppercase tracking-widest text-xs">Platform</span>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">Library</a>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">Analysis</a>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">API</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[var(--color-primary)] font-bold uppercase tracking-widest text-xs">Resources</span>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">Documentation</a>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">Whitepapers</a>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors">Community</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[var(--color-outline)]">
        <span>© 2026 MOLECULE LENS INTERACTIVE. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[var(--color-primary)] transition-colors">PRIVACY POLICY</a>
          <a href="#" className="hover:text-[var(--color-primary)] transition-colors">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
}
