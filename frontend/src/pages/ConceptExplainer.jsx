import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { InformationCircleIcon, ArrowPathIcon, BeakerIcon, BookOpenIcon, ServerStackIcon, PresentationChartLineIcon, QuestionMarkCircleIcon, CommandLineIcon } from '@heroicons/react/24/outline';
import { useInViewport } from '../hooks/useInViewport';
import MoleculeViewer from '../components/MoleculeViewer';

function SectionReveal({ children, delay = 0, className = "" }) {
  const { ref, isInViewport } = useInViewport({ threshold: 0.1 });
  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out ${isInViewport ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function ConceptExplainer() {
  const { id } = useParams();
  const [concept, setConcept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/concepts/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Server error: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (data.error) throw new Error(data.error);
        setConcept(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (concept) {
      document.title = `${concept.name} - MoleculeLens`;
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.content = concept.explanation.substring(0, 160);
    }
  }, [concept]);

  const { ref: viewerContainerRef } = useInViewport({ threshold: 0.1 });

  if (loading) {
    return (
      <div className="flex min-h-screen pt-20 items-center justify-center">
        <div className="glass-card p-10 rounded-2xl flex flex-col items-center">
          <ArrowPathIcon className="w-10 h-10 text-[var(--color-primary-fixed)] animate-spin mb-4" />
          <p className="font-mono text-sm tracking-widest uppercase">Synthesizing Data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen pt-20 items-center justify-center">
        <div className="glass-card border-[var(--color-error)] p-10 rounded-2xl flex flex-col items-center max-w-md text-center">
          <InformationCircleIcon className="w-10 h-10 text-[var(--color-error)] mb-4" />
          <h2 className="text-xl font-bold text-[var(--color-error)] mb-2">Error</h2>
          <p className="text-[var(--color-on-surface-variant)] mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[var(--color-error)] text-black font-bold rounded-lg hover:bg-white transition-colors">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen pt-20">
      {/* Side Navigation Shell */}
      <aside className="fixed left-[var(--spacing-glass-margin)] top-24 bottom-[var(--spacing-glass-margin)] hidden md:flex flex-col z-40 bg-white/3 backdrop-blur-[20px] w-64 rounded-[var(--radius-xl)] border-r border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary-fixed-dim)]/20 flex items-center justify-center">
              <BeakerIcon className="w-5 h-5 text-[var(--color-primary-fixed)]" />
            </div>
            <h2 className="text-lg font-bold text-[var(--color-primary-fixed)]">Project Alpha</h2>
          </div>
          <p className="text-xs text-[var(--color-on-surface-variant)] font-medium">Protein Folding Study</p>
        </div>
        
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="space-y-1">
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors duration-300">
              <BookOpenIcon className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Workspace</span>
            </a>
            <a href="#" className="bg-white/10 text-[var(--color-primary-fixed)] border-l-4 border-[var(--color-primary-fixed-dim)] px-6 py-3 flex items-center gap-3 transition-colors duration-300">
              <ServerStackIcon className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Library</span>
            </a>
            <a href="#" className="text-[var(--color-on-surface-variant)] hover:bg-white/5 px-6 py-3 flex items-center gap-3 transition-colors duration-300">
              <PresentationChartLineIcon className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Dynamics</span>
            </a>
          </div>
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button className="w-full bg-[var(--color-primary-fixed)] text-[var(--color-on-primary-fixed)] py-3 rounded-lg font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all mb-4">
            New Analysis
          </button>
          <div className="flex justify-around text-[var(--color-on-surface-variant)]">
            <button className="hover:text-[var(--color-primary-fixed)] transition-colors"><QuestionMarkCircleIcon className="w-5 h-5" /></button>
            <button className="hover:text-[var(--color-primary-fixed)] transition-colors"><CommandLineIcon className="w-5 h-5" /></button>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-72 flex-1 relative px-[var(--spacing-container-padding)] pb-32 w-full lg:pr-80">
        <SectionReveal>
          <section className="relative h-[716px] flex flex-col justify-center items-start mb-24 overflow-hidden rounded-[var(--radius-xl)]">
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 space-y-6 max-w-3xl">
              <div className="glass-pill px-4 py-1.5 rounded-full inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary-fixed)] animate-pulse"></span>
                <span className="text-xs font-semibold text-[var(--color-on-surface-variant)] uppercase tracking-widest">{concept.category || 'General'}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-primary-fixed)] glow-cyan leading-tight tracking-tight">{concept.name}</h1>
              <p className="text-xl text-[var(--color-on-surface-variant)] max-w-xl leading-relaxed">
                {concept.explanation}
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Explanation & 3D Viewer Placeholder */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-[var(--spacing-gutter)] items-start mb-24">
          <SectionReveal className="xl:col-span-4 h-full" delay={100}>
            <div className="glass-card p-8 rounded-[var(--radius-xl)] h-full flex flex-col justify-center">
              <InformationCircleIcon className="w-10 h-10 text-[var(--color-primary-fixed)] mb-4" />
              <p className="text-lg font-semibold text-[var(--color-on-surface)] leading-relaxed mb-6">
                Structure & Function
              </p>
              <p className="text-[var(--color-on-surface-variant)] leading-relaxed text-sm">
                {concept.explanation}
              </p>
            </div>
          </SectionReveal>
          
          <div className="xl:col-span-8 h-[600px]" ref={viewerContainerRef}>
            <div className="glass-card rounded-[var(--radius-xl)] overflow-hidden flex flex-col h-full relative">
              {concept.pdb_id ? (
                <MoleculeViewer pdbId={concept.pdb_id} />
              ) : (
                <div className="flex-1 flex items-center justify-center opacity-50 bg-black/20">
                  <div className="flex flex-col items-center">
                    <BeakerIcon className="w-10 h-10 mb-4 text-[var(--color-on-surface-variant)]" />
                    <span className="font-mono text-sm tracking-widest uppercase">No PDB Data Available</span>
                    <p className="text-xs mt-2 text-[var(--color-on-surface-variant)] text-center max-w-xs">This concept does not map to a single PDB structure.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        {concept.how_it_works && concept.how_it_works.length > 0 && (
          <SectionReveal delay={200} className="mb-24">
            <div className="glass-card p-10 rounded-[var(--radius-xl)] relative overflow-hidden">
              <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
                <span className="w-8 h-1 bg-[var(--color-primary-fixed)] rounded-full"></span>
                How it Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {concept.how_it_works.map((step, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="w-12 h-12 rounded-full border border-[var(--color-primary-fixed)] flex items-center justify-center font-bold text-[var(--color-primary-fixed)]">
                      {step.step_number || idx + 1}
                    </div>
                    <h4 className="font-bold text-lg">{step.title}</h4>
                    <p className="text-[var(--color-on-surface-variant)] text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        )}

        {/* Stats Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-[var(--spacing-gutter)] mb-24">
          {concept.key_facts && concept.key_facts.map((stat, i) => (
            <SectionReveal key={i} delay={i * 100}>
              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-[var(--color-primary-fixed)] group hover:bg-white/10 transition-all duration-300 h-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-on-surface-variant)] mb-2">{stat.label}</p>
                <h3 className="text-2xl font-semibold text-[var(--color-primary-fixed)] group-hover:scale-105 origin-left transition-transform">{stat.value}</h3>
              </div>
            </SectionReveal>
          ))}
        </section>

        {/* Related Concepts */}
        {concept.related_concepts && concept.related_concepts.length > 0 && (
          <SectionReveal delay={300} className="mb-24">
            <h3 className="text-2xl font-bold mb-6 text-[var(--color-primary-fixed)]">Related Concepts</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
              {concept.related_concepts.map((related, idx) => {
                const slug = related.toLowerCase().replace(/\s+/g, '-');
                return (
                  <Link to={`/concept/${slug}`} key={idx} className="snap-start shrink-0 glass-card p-6 rounded-2xl w-64 hover:border-[var(--color-primary-fixed)] hover:bg-white/5 transition-all group">
                    <h4 className="font-bold text-lg mb-2 text-[var(--color-on-surface)] group-hover:text-[var(--color-primary-fixed)] transition-colors">{related}</h4>
                    <p className="text-xs text-[var(--color-on-surface-variant)] flex items-center gap-1 group-hover:text-white transition-colors">
                      Explore <ArrowPathIcon className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
                    </p>
                  </Link>
                );
              })}
            </div>
          </SectionReveal>
        )}
      </main>

      {/* Right Inspector Panel */}
      <div className="fixed right-[var(--spacing-glass-margin)] top-24 bottom-[var(--spacing-glass-margin)] w-72 hidden xl:flex flex-col gap-[var(--spacing-gutter)] z-30 pointer-events-none">
        <div className="glass-card p-6 rounded-[var(--radius-xl)] pointer-events-auto">
          <h4 className="text-xs font-semibold text-[var(--color-primary-fixed)] uppercase tracking-wider mb-4">Structural Data</h4>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-[var(--color-on-surface-variant)]">PDB ID</span>
              <span className="text-[var(--color-primary-fixed)]">{concept.pdb_id || 'N/A'}</span>
            </div>
            {concept.key_facts && concept.key_facts.slice(0, 2).map((fact, i) => (
              <div key={i} className="flex justify-between border-b border-white/5 pb-2 gap-2">
                <span className="text-[var(--color-on-surface-variant)] truncate">{fact.label}</span>
                <span className="text-[var(--color-primary-fixed)] text-right">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-[var(--radius-xl)] flex-1 pointer-events-auto flex flex-col">
          <h4 className="text-xs font-semibold text-[var(--color-primary-fixed)] uppercase tracking-wider mb-4">Telemetry</h4>
          <div className="flex-1 space-y-4 opacity-70">
            <div className="h-12 bg-white/5 rounded-lg w-full relative overflow-hidden">
              <div className="absolute inset-0 bg-[var(--color-primary-fixed)]/20 w-[65%] animate-pulse"></div>
              <div className="absolute inset-0 flex items-center px-4 justify-between text-[10px] font-mono">
                <span>RELIABILITY</span>
                <span>98.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
