import { Link, useNavigate } from 'react-router-dom';
import { MagnifyingGlassIcon, ArrowRightIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { useState, useEffect, useRef, useCallback } from 'react';

const CATEGORY_COLORS = {
  Enzyme: 'text-[var(--color-primary-fixed)] bg-[var(--color-primary-container)]/20 border-[var(--color-primary-fixed)]/20',
  Pathogen: 'text-[var(--color-secondary-fixed-dim)] bg-[var(--color-secondary-container)]/20 border-[var(--color-secondary-fixed)]/20',
  Genetics: 'text-[var(--color-tertiary)] bg-[var(--color-tertiary)]/20 border-[var(--color-tertiary)]/20',
  Metabolic: 'text-[var(--color-primary-fixed-dim)] bg-[var(--color-primary-container)]/20 border-[var(--color-primary-fixed)]/20',
  General: 'text-[var(--color-on-surface)] bg-white/10 border-white/20'
};

const DEFAULT_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwA-m1ZypfFColcsqucPaJU_w-Mqmwkz9vq2u5mcrlU0v463CV6dThi6z_8Qj4ULevPKzhOk-K-XNXl-tvzDFncQi98Wnj24HEQaw19VfuAbhMcSFms73dPeCClLIXPO4x_a3SCPBdJ5Z3tax5zNVc1r0DKJggsltKIoDXE03VcUL-u3xlR0yYCaOP7RlKgoAN2kA4YaiSelMigzxcAmZTJY173IkhqOvnkb1MxC9RnxoT4xqeoVzf94d-kESkc7tg0fDZC_gUyaE';

export default function Home() {
  const navigate = useNavigate();
  const [concepts, setConcepts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const observerTarget = useRef(null);

  const fetchConcepts = async (pageNum, cat) => {
    setLoading(true);
    try {
      const catQuery = cat && cat !== 'All' ? `&category=${cat}` : '';
      const res = await fetch(`/api/concepts?page=${pageNum}&limit=8${catQuery}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      
      if (pageNum === 1) {
        setConcepts(json.data);
      } else {
        setConcepts(prev => [...prev, ...json.data]);
      }
      
      setHasMore(pageNum < json.meta.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConcepts(page, selectedCategory);
  }, [page, selectedCategory]);

  const handleCategorySelect = (cat) => {
    if (cat === selectedCategory) return;
    setConcepts([]);
    setPage(1);
    setHasMore(true);
    setSelectedCategory(cat);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [observerTarget, hasMore, loading]);

  return (
    <main className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface-container-lowest)]/40 via-transparent to-[var(--color-surface-container-lowest)] z-10"></div>
          <div 
            className="w-full h-full scale-110 blur-xl opacity-60 bg-cover bg-center" 
            style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC25nfOz70k8Nc4f8KW2VRjtsFBzyIZe81hs_DNmqOuv2_DyWnwF97t4Ay63kzhhOxoi0OULLrJARIIxH7uxl6R05FEUp25mVma015G76rm8BwyquxOhkvwrzgdwiEcJjb1YyD6i80zrEzhBPdlrqS6pT-xQzXus6WNroQDSd2QCRb46y5rpVUVJI6Amd25ipVYQtaJYMAXx9ONYZqqQp0CjcCOIeiKXXb6rpFQMgYMQItSL_h-IfOJylBqdS2e3BQHRk71eE1gv7g')"}}
          />
        </div>
        
        <div className="relative z-20 text-center max-w-4xl w-full">
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-primary)] mb-2 glow-cyan tracking-tight">MoleculeLens</h1>
          <p className="text-2xl md:text-3xl text-[var(--color-on-surface-variant)] mb-12 font-semibold tracking-tight">Understand any molecule, instantly</p>
          
          <div className="relative w-full max-w-2xl mx-auto mb-8 transition-transform duration-300 hover:scale-[1.01]">
            <div className="glass-card rounded-full px-8 py-5 flex items-center shadow-2xl border-white/20 hover:border-[var(--color-primary-fixed)]">
              <MagnifyingGlassIcon className="text-[var(--color-primary-fixed)] w-6 h-6 mr-4" />
              <input 
                type="text"
                placeholder="What do you want to understand today? (Press Enter to search)"
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-base w-full placeholder:text-[var(--color-outline-variant)] font-mono text-[var(--color-on-surface)]"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim() !== '') {
                    const slug = e.target.value.trim().toLowerCase().replace(/\s+/g, '-');
                    navigate(`/concept/${slug}`);
                  }
                }}
              />
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Protein Folding', 'DNA Replication', 'Photosynthesis', 'mRNA Vaccines', 'Enzyme Catalysis', 'Antibody Structure'].map((chip) => (
              <Link to={`/concept/${chip.toLowerCase().replace(/\\s+/g, '-')}`} key={chip} className="glass-pill px-5 py-2 rounded-full text-xs font-semibold text-[var(--color-on-surface)] hover:border-[var(--color-primary-fixed-dim)] hover:text-[var(--color-primary-fixed)] transition-all active:scale-95">
                {chip}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Molecular Repository Section */}
      <section className="relative z-20 py-24 px-[var(--spacing-container-padding)] max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-semibold text-[var(--color-primary)] mb-2 tracking-tight">Molecular Repository</h2>
            <p className="text-[var(--color-on-surface-variant)] max-w-xl">Browse our high-fidelity library of biological structures, simulated in real-time with chemical precision.</p>
          </div>
          <a href="#" className="group flex items-center gap-2 text-[var(--color-primary-fixed)] font-bold hover:gap-3 transition-all duration-300">
            See all 
            <ArrowRightIcon className="w-5 h-5 text-[var(--color-primary-fixed)] transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {['All', 'Enzyme', 'Pathogen', 'Genetics', 'Metabolic', 'Proteins'].map(cat => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat 
                  ? 'bg-[var(--color-primary-fixed)] text-[var(--color-on-primary-fixed)]' 
                  : 'glass-pill text-[var(--color-on-surface)] hover:border-[var(--color-primary-fixed-dim)] hover:text-[var(--color-primary-fixed)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--spacing-gutter)]">
          {concepts.map((concept) => {
            const tagColor = CATEGORY_COLORS[concept.category] || CATEGORY_COLORS['General'];
            return (
              <div key={concept.id} className="glass-card p-6 rounded-2xl flex flex-col h-full group/card transition-all duration-500">
                <div className="aspect-square rounded-lg mb-6 overflow-hidden border border-white/10 relative">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover/card:scale-110 opacity-70"
                    style={{backgroundImage: `url('${DEFAULT_IMAGE}')`}}
                  />
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xl opacity-30 text-white font-bold tracking-widest">{concept.pdb_id || 'MOL'}</div>
                </div>
                <div className="mb-4">
                  <span className={`font-semibold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${tagColor}`}>
                    {concept.category || 'General'}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[var(--color-on-surface)] mb-2 truncate">{concept.name}</h3>
                <p className="text-[var(--color-on-surface-variant)] text-sm mb-6 flex-grow line-clamp-3">{concept.explanation}</p>
                <Link to={`/concept/${concept.slug}`} className="w-full py-2 text-center border border-white/10 rounded-lg text-sm font-bold text-[var(--color-on-surface)] hover:bg-[var(--color-primary-fixed)] hover:text-[var(--color-on-primary-fixed)] transition-all">
                  Inspect Model
                </Link>
              </div>
            );
          })}
        </div>

        {/* Loading Spinner & Sentinel */}
        <div ref={observerTarget} className="mt-12 flex justify-center py-8">
          {loading && (
            <div className="glass-pill px-6 py-3 rounded-full flex items-center gap-3">
              <ArrowPathIcon className="w-5 h-5 text-[var(--color-primary-fixed)] animate-spin" />
              <span className="text-sm font-semibold uppercase tracking-widest">Loading Repository...</span>
            </div>
          )}
          {!hasMore && concepts.length > 0 && (
            <span className="text-[var(--color-outline)] text-sm font-mono">END OF ARCHIVE</span>
          )}
        </div>
      </section>
    </main>
  );
}
