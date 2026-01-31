import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Cloud, 
  Container, 
  GitBranch, 
  Code, 
  Terminal,
  Settings,
  Network
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud Platforms',
    icon: <Cloud className="w-6 h-6" />,
    skills: ['AWS (EC2, ECS, EKS, S3, RDS, Lambda)', 'Azure', 'GCP', 'IAM', 'CloudWatch'],
    color: 'from-orange-500 to-yellow-500'
  },
  {
    title: 'Infrastructure as Code',
    icon: <Settings className="w-6 h-6" />,
    skills: ['Terraform', 'AWS SAM', 'CloudFormation', 'Ansible'],
    color: 'from-purple-500 to-indigo-500'
  },
  {
    title: 'Containerization',
    icon: <Container className="w-6 h-6" />,
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Amazon ECR', 'Fargate'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'CI/CD & DevOps',
    icon: <GitBranch className="w-6 h-6" />,
    skills: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Git', 'Maven'],
    color: 'from-red-500 to-orange-500'
  },
  {
    title: 'Scripting & Automation',
    icon: <Code className="w-6 h-6" />,
    skills: ['Python', 'Bash/Shell Scripting', 'n8n', 'Flowise'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    title: 'OS & Networking',
    icon: <Network className="w-6 h-6" />,
    skills: ['Linux (RHEL/Ubuntu)', 'Apache', 'Nginx', 'VPC', 'DNS', 'Load Balancers'],
    color: 'from-indigo-500 to-purple-500'
  }
];

const Skills = () => {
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
      const cards = cardsRef.current?.querySelectorAll('.skill-card');
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 60, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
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
      id="skills"
      className="section-container py-20 relative"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building, deploying, and scaling modern cloud infrastructure
          </p>
        </div>

        {/* Skills Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-card glass-card rounded-2xl p-6 group cursor-pointer"
            >
              {/* Card header */}
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 text-sm bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-300 hover:border-indigo-500/50 hover:text-indigo-400 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills row */}
        <div className="mt-12 glass-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-slate-400 text-sm">Also experienced with:</span>
            {['Prometheus', 'Grafana', 'ELK Stack', 'Redis', 'PostgreSQL', 'MongoDB', 'Helm', 'Istio'].map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm glass rounded-full text-slate-300 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
