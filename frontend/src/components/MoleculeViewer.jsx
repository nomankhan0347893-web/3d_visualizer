import { useEffect, useRef, useState } from 'react';
import * as $3Dmol from '3dmol';
import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function MoleculeViewer({ pdbId }) {
  const viewerRef = useRef(null);
  const [viewer, setViewer] = useState(null);
  const [style, setStyle] = useState('cartoon');
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'

  useEffect(() => {
    if (!viewerRef.current || !pdbId) return;
    
    let v = viewer;
    if (!v) {
      v = $3Dmol.createViewer(viewerRef.current, {
        defaultcolors: $3Dmol.rasmolElementColors
      });
      setViewer(v);
    }
    
    v.clear();
    
    // Fetch PDB data directly from RCSB
    const url = `https://files.rcsb.org/view/${pdbId}.pdb`;
    
    setStatus('loading');
    
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.text();
      })
      .then(data => {
        v.addModel(data, "pdb");
        applyStyle(v, style);
        v.zoomTo();
        v.render();
        setStatus('success');
      })
      .catch(err => {
        console.error("Failed to load PDB:", err);
        setStatus('error');
      });
      
  }, [pdbId]);

  const applyStyle = (v, selectedStyle) => {
    v.setStyle({}, {}); // clear style
    if (selectedStyle === 'cartoon') {
      v.setStyle({}, { cartoon: { color: 'spectrum' } });
    } else if (selectedStyle === 'surface') {
      v.addSurface($3Dmol.SurfaceType.VDW, {
        opacity: 0.85,
        color: 'white'
      });
    } else if (selectedStyle === 'stick') {
      v.setStyle({}, { stick: {} });
    }
    v.render();
  };

  const handleStyleChange = (newStyle) => {
    setStyle(newStyle);
    if (viewer) {
      viewer.removeAllSurfaces();
      applyStyle(viewer, newStyle);
    }
  };

  return (
    <div className="w-full h-full relative">
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20">
          <div className="flex flex-col items-center">
            <ArrowPathIcon className="w-10 h-10 animate-spin mb-4 text-[var(--color-primary-fixed)]" />
            <span className="font-mono text-sm tracking-widest uppercase text-white">Loading 3D Data...</span>
          </div>
        </div>
      )}
      
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20">
          <div className="flex flex-col items-center text-center">
            <ExclamationTriangleIcon className="w-10 h-10 mb-4 text-[var(--color-error)]" />
            <span className="font-mono text-sm tracking-widest uppercase text-white">Failed to load PDB {pdbId}</span>
            <p className="text-xs text-white/70 mt-2">The structure might not exist in the RCSB database.</p>
          </div>
        </div>
      )}

      {/* Container for the 3D viewer */}
      <div ref={viewerRef} className="w-full h-full absolute inset-0 z-0" style={{ position: 'absolute' }}></div>
      
      {/* Controls */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center gap-4 z-10 pointer-events-none">
        <div className="pointer-events-auto bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex gap-2">
          <button 
            onClick={() => handleStyleChange('cartoon')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${style === 'cartoon' ? 'bg-[var(--color-primary-fixed)] text-black' : 'text-white hover:bg-white/20'}`}
          >
            Cartoon
          </button>
          <button 
            onClick={() => handleStyleChange('surface')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${style === 'surface' ? 'bg-[var(--color-primary-fixed)] text-black' : 'text-white hover:bg-white/20'}`}
          >
            Surface
          </button>
          <button 
            onClick={() => handleStyleChange('stick')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${style === 'stick' ? 'bg-[var(--color-primary-fixed)] text-black' : 'text-white hover:bg-white/20'}`}
          >
            Stick
          </button>
        </div>
      </div>
    </div>
  );
}
