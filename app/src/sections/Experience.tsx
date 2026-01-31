import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  type: 'fulltime' | 'internship';
  achievements: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: 'Cloud & DevOps Engineer',
    company: 'ATH Infosystems',
    period: 'Sept 2024 – Present',
    location: 'Noida, India',
    type: 'fulltime',
    achievements: [
      'Engineered multi-stage CI/CD pipelines using Jenkins and GitLab, automating build, test, and deployment cycles which reduced release time by 50%',
      'Provisioned and managed scalable cloud infrastructure using Terraform, implementing state management and drift detection',
      'Deployed microservices utilizing Docker and Kubernetes, configuring Horizontal Pod Autoscaling (HPA) and Ingress controllers',
      'Managed multi-cloud operations (AWS/GCP) with 99.9% uptime; implemented Auto Scaling Groups and spot instances, resulting in a 25% reduction in monthly cloud infrastructure costs',
      'Developed automated workflows using n8n and Python scripts for lead data compliance and auditing, reducing manual operational overhead by 40%',
      'Integrated HawkSearch indexing into BigCommerce via RESTful APIs and optimized python-based backend jobs'
    ]
  },
  {
    title: 'Cloud DevOps Intern',
    company: 'ATH Infosystems',
    period: 'May 2024 – Aug 2024',
    location: 'Noida, India',
    type: 'internship',
    achievements: [
      'Administered Linux environments (Ubuntu/CentOS), performing user management, permission hardening, and automation of routine system tasks using Bash scripting',
      'Configured and hardened LAMP stacks, setting up Apache/Nginx reverse proxies, SSL certificates, and firewall rules (UFW/Security Groups)',
      'Designed Virtual Private Cloud (VPC) architectures including public/private subnets, Route Tables, and NAT Gateways to ensure secure network isolation'
    ]
  }
];

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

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

      // Timeline items animation
      const items = timelineRef.current?.querySelectorAll('.timeline-item');
      if (items) {
        items.forEach((item, index) => {
          gsap.fromTo(item,
            { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }

      // Timeline line animation
      gsap.fromTo('.timeline-line-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section-container py-20 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">Work Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Building expertise in cloud infrastructure and DevOps practices
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 md:-translate-x-1/2">
            <div className="timeline-line-progress absolute inset-0 bg-gradient-to-b from-indigo-500 to-purple-500 origin-top" />
          </div>

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`timeline-item relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 md:-translate-x-1/2 z-10 timeline-node animate-pulse-glow" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <div className="glass-card rounded-2xl p-6 hover:border-indigo-500/30 transition-colors duration-300">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-indigo-400">
                          <span className="font-medium">{exp.company}</span>
                          <span className={`px-2 py-0.5 text-xs rounded-full ${
                            exp.type === 'fulltime' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {exp.type === 'fulltime' ? 'Full-time' : 'Internship'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-5">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3">
                          <ChevronRight className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" />
                          <span className="text-slate-300 text-sm leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
