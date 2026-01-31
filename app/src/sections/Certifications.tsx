import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Calendar, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Certification {
  name: string;
  issuer: string;
  date: string;
  badge: string;
  skills: string[];
}

interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: '2025',
    badge: 'AWS-SAA',
    skills: ['EC2', 'S3', 'VPC', 'RDS', 'Lambda', 'CloudFormation', 'IAM']
  }
];

const education: Education = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'GLA University',
  period: '2020 – 2024',
  location: 'Mathura, India'
};

const Certifications = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const certCardRef = useRef<HTMLDivElement>(null);
  const eduCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Certification card flip animation
      gsap.fromTo(certCardRef.current,
        { opacity: 0, rotateY: 90 },
        {
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: certCardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Education card animation
      gsap.fromTo(eduCardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: eduCardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="section-container py-20 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <Award className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Certifications & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Professional certifications and academic background
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Certifications */}
          <div ref={certCardRef} className="space-y-6">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              Certifications
            </h3>
            
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group"
              >
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  {/* Badge header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <span className="text-white font-bold text-xs">AWS</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{cert.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span>{cert.issuer}</span>
                        <span>•</span>
                        <span className="text-indigo-400">{cert.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Skills covered */}
                  <div className="mb-4">
                    <p className="text-sm text-slate-400 mb-2">Skills validated:</p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, sIndex) => (
                        <span
                          key={sIndex}
                          className="flex items-center gap-1 px-2 py-1 text-xs bg-slate-800/70 rounded-lg text-slate-300"
                        >
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400">Credential Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div ref={eduCardRef} className="space-y-6">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              Education
            </h3>
            
            <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/20 to-indigo-500/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{education.degree}</h4>
                    <div className="text-indigo-400 font-medium">{education.institution}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{education.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-slate-500 rounded-full" />
                    <span>{education.location}</span>
                  </div>
                </div>

                {/* Academic highlights */}
                <div className="mt-5 pt-5 border-t border-slate-700/50">
                  <p className="text-sm text-slate-400 mb-3">Key coursework:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Data Structures', 'Algorithms', 'Database Systems', 'Computer Networks', 'Operating Systems', 'Cloud Computing'].map((course, cIndex) => (
                      <span
                        key={cIndex}
                        className="px-2.5 py-1 text-xs bg-slate-800/50 rounded-lg text-slate-300 border border-slate-700/30"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
