import { useState, useEffect, useRef } from 'react';

export function useInViewport(options = { threshold: 0.1, rootMargin: '0px' }) {
  const [isInViewport, setIsInViewport] = useState(false);
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(([entry]) => {
      // Once it enters, we keep it true (fade in once)
      if (entry.isIntersecting) {
        setIsInViewport(true);
        observer.unobserve(element);
      }
    }, options);
    
    observer.observe(element);
    
    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [options.threshold, options.rootMargin]);
  
  return { ref, isInViewport };
}
