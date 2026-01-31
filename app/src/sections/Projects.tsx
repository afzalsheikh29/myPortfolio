import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Folder, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  metrics?: string;
}

const projects: Project[] = [
  {
    title: 'CI/CD Pipeline Optimization',
    description: 'Engineered multi-stage CI/CD pipelines to automate build, test, and deployment cycles, significantly reducing release time and ensuring zero-downtime deployments.',
    highlights: [
      'Implemented Jenkins and GitLab CI for automated workflows',
      'Configured Docker containerization for consistent environments',
      'Set up automated testing and quality gates'
    ],
    technologies: ['Jenkins', 'GitLab CI', 'Docker', 'Git', 'Maven'],
    metrics: '50% faster releases'
  },
  {
    title: 'Kubernetes Orchestration Platform',
    description: 'Deployed and managed microservices architecture using Docker and Kubernetes, ensuring high availability and automatic scaling under varying traffic loads.',
    highlights: [
      'Configured Horizontal Pod Autoscaling (HPA) for dynamic scaling',
      'Implemented Ingress controllers for traffic management',
      'Set up monitoring and logging with Prometheus and Grafana'
    ],
    technologies: ['Kubernetes', 'Docker', 'AWS EKS', 'Helm', 'Prometheus'],
    metrics: '99.9% uptime'
  },
  {
    title: 'Infrastructure as Code Implementation',
    description: 'Provisioned and managed scalable cloud infrastructure using Terraform, implementing state management and drift detection for standardized production environments.',
    highlights: [
      'Created reusable Terraform modules for AWS and Azure',
      'Implemented remote state management with S3 backend',
      'Set up automated drift detection and remediation'
    ],
    technologies: ['Terraform', 'AWS', 'Azure', 'CloudFormation', 'SAM'],
    metrics: '25% cost reduction'
  },
  {
    title: 'Process Automation Framework',
    description: 'Developed automated workflows using n8n and Python scripts for lead data compliance and auditing, significantly reducing manual operational overhead.',
    highlights: [
      'Built n8n workflows for data processing pipelines',
      'Created Python scripts for compliance auditing',
      'Integrated with BigCommerce via RESTful APIs'
    ],
    technologies: ['Python', 'n8n', 'Flowise', 'REST APIs', 'BigCommerce'],
    metrics: '40% less manual work'
  }
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.project-card');
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 80, rotateX: 15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-container py-20 relative"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <Folder className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">Featured Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Impactful projects that demonstrate expertise in cloud infrastructure and DevOps practices
          </p>
        </div>

        {/* Projects Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card glass-card rounded-2xl p-6 lg:p-8 group hover:border-indigo-500/40 transition-all duration-500"
              style={{ perspective: '1000px' }}
            >
              {/* Card header */}
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                {project.metrics && (
                  <div className="px-3 py-1.5 glass rounded-full">
                    <span className="text-sm font-medium text-indigo-400">{project.metrics}</span>
                  </div>
                )}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-5 leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6">
                {project.highlights.map((highlight, hIndex) => (
                  <li key={hIndex} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/50">
                {project.technologies.map((tech, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2.5 py-1 text-xs bg-slate-800/70 rounded-lg text-slate-400 border border-slate-700/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
