'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    gsap.ticker.lagSmoothing(0);
    const lenis = new Lenis({ autoRaf: false, anchors: true, allowNestedScroll: true });
    (window as any).lenis = lenis;
    
    lenis.on('scroll', ScrollTrigger.update);
    
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    
    const resync = () => { 
      lenis.resize(); 
      ScrollTrigger.refresh(); 
    };
    
    window.addEventListener('load', resync);
    
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('load', resync);
      lenis.destroy();
    };
  }, []);
  
  return <>{children}</>;
}