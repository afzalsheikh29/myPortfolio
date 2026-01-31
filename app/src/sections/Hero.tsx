import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Cloud, Server, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.fromTo(headingRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
        '-=0.3'
      )
      .fromTo(iconsRef.current?.children || [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        '-=0.3'
      );

      // Scroll-triggered exit animation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.5) {
            const exitProgress = (progress - 0.5) * 2;
            gsap.set(headingRef.current, {
              opacity: 1 - exitProgress,
              scale: 1 + exitProgress * 0.5,
              y: -exitProgress * 100
            });
            gsap.set(subtitleRef.current, {
              opacity: 1 - exitProgress,
              y: exitProgress * 50
            });
            gsap.set(ctaRef.current, {
              opacity: 1 - exitProgress
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-container flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-indigo-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Floating tech icons */}
        <div ref={iconsRef} className="flex justify-center gap-6 mb-8">
          <div className="w-12 h-12 glass rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '0s' }}>
            <Cloud className="w-6 h-6 text-indigo-400" />
          </div>
          <div className="w-12 h-12 glass rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
            <Server className="w-6 h-6 text-purple-400" />
          </div>
          <div className="w-12 h-12 glass rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
            <Code className="w-6 h-6 text-indigo-400" />
          </div>
        </div>

        {/* Main heading */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
        >
          <span className="gradient-text text-glow">AFZAL KHAN</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-10 font-light tracking-wide"
        >
          Cloud & DevOps Engineer
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={scrollToAbout}
          className="btn-glow glass-card px-8 py-4 rounded-full text-lg font-medium text-white hover:scale-105 transition-transform duration-300 glow-indigo"
        >
          Explore My Work
          <ChevronDown className="inline-block ml-2 w-5 h-5 animate-bounce" />
        </button>

        {/* Stats preview */}
        <div className="flex justify-center gap-8 mt-16 text-slate-400">
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-400">1.5+</div>
            <div className="text-sm">Years Exp.</div>
          </div>
          <div className="w-px bg-slate-700" />
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">25%</div>
            <div className="text-sm">Cost Saved</div>
          </div>
          <div className="w-px bg-slate-700" />
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-400">99.9%</div>
            <div className="text-sm">Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
