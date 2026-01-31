import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingDown, Activity, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content slide in animation
      gsap.fromTo(contentRef.current,
        { opacity: 0, x: -80 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Image reveal animation
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 80, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Stats counter animation
      const statElements = statsRef.current?.querySelectorAll('.stat-value');
      statElements?.forEach((stat) => {
        const target = parseFloat(stat.getAttribute('data-value') || '0');
        gsap.fromTo(stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: target % 1 === 0 ? 1 : 0.1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-container flex items-center py-20 relative"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/10 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
              <span className="text-sm text-slate-300">About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Building <span className="gradient-text">Scalable</span> Infrastructure
            </h2>

            <div className="glass-card rounded-2xl p-6 sm:p-8 mb-8">
              <p className="text-slate-300 leading-relaxed text-lg">
                Results-oriented <span className="text-indigo-400 font-medium">Cloud & DevOps Engineer</span> with 
                <span className="text-purple-400 font-medium"> 1.5+ years</span> of experience architecting scalable 
                infrastructure on <span className="text-indigo-400">AWS</span>, 
                <span className="text-purple-400"> Azure</span>, and 
                <span className="text-indigo-400"> GCP</span>. Expert in automating CI/CD pipelines, 
                orchestrating containerized applications via Kubernetes, and managing Infrastructure as Code (IaC) using Terraform.
              </p>
              <p className="text-slate-300 leading-relaxed mt-4">
                Proven track record in reducing cloud costs by 25% and optimizing deployment workflows. 
                Certified AWS Solutions Architect committed to implementing DevSecOps best practices and high-availability systems.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4">
              <div className="glass-card rounded-xl p-4 text-center">
                <Calendar className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                <div className="stat-value text-2xl sm:text-3xl font-bold text-white" data-value="1.5">0</div>
                <div className="text-xs sm:text-sm text-slate-400">Years Exp.</div>
              </div>
              <div className="glass-card rounded-xl p-4 text-center">
                <TrendingDown className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                <div className="stat-value text-2xl sm:text-3xl font-bold text-white" data-value="25">0</div>
                <div className="text-xs sm:text-sm text-slate-400">% Cost Saved</div>
              </div>
              <div className="glass-card rounded-xl p-4 text-center">
                <Activity className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                <div className="stat-value text-2xl sm:text-3xl font-bold text-white" data-value="99.9">0</div>
                <div className="text-xs sm:text-sm text-slate-400">% Uptime</div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div ref={imageRef} className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-2xl opacity-40 animate-pulse" />
              
              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-indigo-500/30 glow-indigo">
                <img
                  src="/profile-photo.jpg"
                  alt="Afzal Khan"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass-card rounded-xl px-4 py-2 animate-float">
                <span className="text-sm font-medium text-indigo-400">AWS Certified</span>
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card rounded-xl px-4 py-2 animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-sm font-medium text-purple-400">DevOps Expert</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
