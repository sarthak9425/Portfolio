import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Code2,
  Server,
  Database,
  Wrench,
  Cpu,
  Layout,
  GraduationCap,
  Award,
  CheckCircle2,
  ArrowUp,
  Menu,
  X,
  Send,
  Sparkles,
  ShieldCheck,
  Terminal,
  Copy,
  Check,
  FileText,
  Printer,
  Info,
  Layers,
  ChevronRight,
  Braces
} from 'lucide-react';

/**
 * ============================================================================
 * 1. PORTFOLIO DATA MODULE (Equivalent to src/data/portfolioData.js)
 *    All personal details, projects, skills, education, and certifications
 *    are cleanly separated from presentation components for effortless updates.
 * ============================================================================
 */
export const portfolioData = {
  personal: {
    brandLogo: 'SP.',
    brandBadge: 'Full Stack',
    name: 'Sarthak Parashar',
    title: 'Aspiring Full Stack Developer (MERN)',
    availability: 'Open to Opportunities',
    heroSubtext:
      'I build modern, responsive and scalable web applications using React, Node.js, Express and MongoDB.',
    email: 'parasharsarthak03@gmail.com',
    phone: '+91-9753040095',
    phoneHref: 'tel:+919753040095',
    // Replace with your exact profile URLs anytime; defaults open GitHub/LinkedIn directly in a new tab
    linkedinUrl: 'https://www.linkedin.com',
    githubUrl: 'https://github.com/sarthak9425',
    resumePdfPath: '/Sarthak_Parashar_Resume.pdf',
    summary:
      'MCA student and aspiring Full Stack Developer with hands-on experience building MERN-stack applications with JWT authentication, RESTful APIs and responsive React interfaces. Completed multiple full-stack and cloud-focused projects and earned a Gold-category AWS AI Practitioner certification (98%). Quick learner with strong problem-solving skills, seeking an entry-level developer role to build reliable, user-friendly web products.'
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ],

  aboutHighlights: [
    {
      title: 'MERN Stack Engineering',
      description:
        'Hands-on experience architecting full-stack applications with MongoDB, Express.js, React.js, and Node.js.',
      icon: 'Layers'
    },
    {
      title: 'Security & API Design',
      description:
        'Practical implementation of RESTful APIs, dual-token JWT authentication, httpOnly cookies, and rate limiting.',
      icon: 'ShieldCheck'
    },
    {
      title: 'Responsive UI Craft',
      description:
        'Building clean, accessible, mobile-first interfaces using React, Vite, Tailwind CSS, and modular state patterns.',
      icon: 'Layout'
    },
    {
      title: 'AWS AI Certified (98%)',
      description:
        'Earned Gold-category AWS AI Practitioner certification via NASSCOM FutureSkills Prime with a 98% score.',
      icon: 'Award'
    }
  ],

  skillCategories: [
    {
      category: 'Programming Languages',
      icon: 'Code2',
      accent: 'from-blue-500 to-cyan-400',
      skills: ['C', 'Java', 'JavaScript']
    },
    {
      category: 'Frontend',
      icon: 'Layout',
      accent: 'from-violet-500 to-blue-500',
      skills: ['HTML', 'CSS', 'React.js', 'Vite', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      icon: 'Server',
      accent: 'from-cyan-500 to-blue-600',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication']
    },
    {
      category: 'Database',
      icon: 'Database',
      accent: 'from-emerald-500 to-cyan-500',
      skills: ['MongoDB']
    },
    {
      category: 'Tools & Platforms',
      icon: 'Wrench',
      accent: 'from-indigo-500 to-violet-500',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'MS Office']
    },
    {
      category: 'Core Concepts',
      icon: 'Cpu',
      accent: 'from-blue-600 to-indigo-500',
      skills: ['Basic Data Structures', 'OOP Fundamentals']
    }
  ],

  projects: [
    {
      id: 'short-link-hub',
      title: 'Branded Short-Link & Bio-Link Hub',
      category: 'MERN Stack',
      featured: true,
      description:
        'A production-minded URL shortening and Link-in-Bio platform featuring custom branded aliases, low-latency 302 redirects, granular click analytics, and multi-theme public bio pages.',
      techStack: [
        'React 18',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
        'JWT',
        'Recharts'
      ],
      features: [
        'Built a full-stack URL shortener with random or custom branded aliases, fast 302 redirects, and click analytics (clicks over time, top referrers, device split) visualized with Recharts.',
        'Public Link-in-Bio pages (/bio/:username) with avatar upload, social links editor, three themes, and downloadable QR codes.'
      ],
      // Swap in your exact repository & live deployment URLs anytime
      githubUrl: 'https://github.com',
      liveDemoUrl: ''
    },
    {
      id: 'electrohub',
      title: 'ElectroHub – E-Commerce Web Application',
      category: 'MERN Stack',
      featured: false,
      description:
        'An end-to-end full-stack e-commerce web application engineered with modular REST APIs, role-aware JWT authentication, and complete shopping lifecycle workflows.',
      techStack: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'JavaScript',
        'JWT',
        'Postman'
      ],
      features: [
        'Built a full-stack e-commerce platform with JWT authentication and RESTful APIs.',
        'Implemented Products, Cart, Wishlist, Address, Orders, Payments, and Reviews & Ratings modules.',
        'Tested APIs thoroughly using Postman and managed source code collaboratively with Git/GitHub.'
      ],
      // Swap in your exact repository & live deployment URLs anytime
      githubUrl: 'https://github.com',
      liveDemoUrl: ''
    },
    {
      id: 'aurahabit',
      title: 'AuraHabit – Habit Tracking Web App',
      category: 'Frontend Project',
      featured: false,
      description:
        'A sleek, bento-style habit tracking and productivity application with interactive analytics, calendar heatmaps, role-based dashboards, and custom UI primitives.',
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Context API'],
      features: [
        'Built a responsive habit tracker with a bento-style dashboard, habit management, calendar view, analytics, and streak-based achievements.',
        'Implemented user/admin roles with an authentication flow and admin dashboard; simulated a backend using a mock API layer with localStorage.',
        'Created reusable UI components (modals, progress rings/bars, badges, spotlight cards) with context-based state management.'
      ],
      // Swap in your exact repository & live deployment URLs anytime
      githubUrl: 'https://github.com',
      liveDemoUrl: ''
    }
  ],

  // Only higher education degrees included (Class 10th and Class 12th intentionally removed)
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Parul University, Vadodara',
      period: '2025 – 2027',
      scoreLabel: 'CGPA',
      scoreValue: '7.56 / 10',
      status: 'Pursuing'
    },
    {
      degree: 'B.Sc (Mathematics)',
      institution: 'Jiwaji University, Gwalior',
      period: '2025',
      scoreLabel: 'Percentage',
      scoreValue: '80%',
      status: 'Completed'
    }
  ],

  certifications: [
    {
      title: 'AWS AI Practitioner – Gold (98%)',
      issuer: 'NASSCOM FutureSkills Prime',
      date: 'Jul 2026',
      highlight: true,
      badge: 'Gold • 98%'
    },
    {
      title: '30-Day Impact Training Program',
      issuer: 'iamneo × Parul University',
      date: 'Jun 2026',
      highlight: false
    },
    {
      title: 'Logic Development Using Python (30 hrs)',
      issuer: 'Parul University',
      date: 'Apr 2026',
      highlight: false
    },
    {
      title: 'Modernize Infrastructure and Applications with Google Cloud',
      issuer: 'Simplilearn SkillUP',
      date: 'Mar 2026',
      highlight: false
    },
    {
      title: 'Beginner Courses: Python, JavaScript, Android, ASP.NET',
      issuer: 'Simplilearn SkillUP',
      date: 'Jul 2026',
      highlight: false
    },
    {
      title: 'Java Programming for Beginners',
      issuer: 'Simplilearn SkillUP',
      date: 'Oct 2025',
      highlight: false
    }
  ]
};

/**
 * ============================================================================
 * 2. REUSABLE UI HELPERS & ICON RESOLVER
 * ============================================================================
 */
const IconResolver = ({ name, className = 'w-5 h-5' }) => {
  const icons = {
    Code2,
    Layout,
    Server,
    Database,
    Wrench,
    Cpu,
    Layers,
    ShieldCheck,
    Award
  };
  const SelectedIcon = icons[name] || Code2;
  return <SelectedIcon className={className} aria-hidden="true" />;
};

/**
 * Smooth scroll utility with sticky navbar offset
 */
const scrollToSection = (sectionId) => {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const navOffset = 76;
  const elementPosition = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: elementPosition - navOffset,
    behavior: 'smooth'
  });
};

/**
 * Custom Scroll-Reveal Wrapper using IntersectionObserver for smooth,
 * zero-dependency entrance animations without layout shift.
 */
const RevealSection = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Reusable AutoWrite Component for normal highlight details
 * (e.g., MCA Student • Parul University, B.Sc Mathematics, AWS Gold).
 */
const AutoWriteText = ({
  phrases = [],
  className = '',
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseDuration = 1800
}) => {
  const safePhrases = Array.isArray(phrases) && phrases.length > 0 ? phrases : [''];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(safePhrases[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = safePhrases[phraseIndex] || '';
    let timeout;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, safePhrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{(safePhrases[phraseIndex] || '').slice(0, charIndex)}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block w-[2px] h-[1em] bg-cyan-400 animate-pulse"
      />
    </span>
  );
};

/**
 * ============================================================================
 * 3. NAVBAR COMPONENT
 * ============================================================================
 */
const Navbar = ({ isDark, toggleTheme, activeSection, onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#09090b]/90 backdrop-blur-xl border-b border-zinc-800/80 shadow-lg shadow-black/20'
            : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
          : isDark
            ? 'bg-[#09090b]/70 backdrop-blur-md border-b border-zinc-800/40'
            : 'bg-white/70 backdrop-blur-md border-b border-slate-200/40'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2"
      >
        {/* Brand Logo + "Full Stack" Pill Badge */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Sarthak Parashar Home"
          className="group flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg px-1"
        >
          <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
            {portfolioData.personal.brandLogo}
          </span>
          <span
            className={`inline-flex items-center text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
              isDark
                ? 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                : 'border-blue-200 bg-blue-50 text-blue-700'
            }`}
          >
            {portfolioData.personal.brandBadge}
          </span>
        </a>

        {/* Prominent Centered Top Navigation Links (Visible on md+ screens) */}
        <ul className="hidden md:flex items-center justify-center gap-0.5 lg:gap-1">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? isDark
                        ? 'text-white bg-zinc-800/85'
                        : 'text-slate-900 bg-slate-100'
                      : isDark
                        ? 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Toggle + Download Resume + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`p-2 rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              isDark
                ? 'bg-zinc-900/90 border-zinc-800 text-zinc-300 hover:text-amber-300 hover:border-zinc-700'
                : 'bg-white border-slate-200 text-slate-700 hover:text-blue-600 hover:border-slate-300 shadow-xs'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            aria-label="Download or Preview Resume"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs lg:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-md shadow-blue-600/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Download className="w-4 h-4" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden p-2 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              isDark
                ? 'bg-zinc-900/90 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Always-Accessible Top Scrollable Nav Bar on Small Viewports */}
      <div
        className={`md:hidden border-t px-3 py-1.5 overflow-x-auto no-scrollbar ${
          isDark
            ? 'bg-[#09090b]/95 border-zinc-800/70'
            : 'bg-white/95 border-slate-200/70'
        }`}
      >
        <ul className="flex items-center gap-1.5 min-w-max">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                      : isDark
                        ? 'text-zinc-400 hover:text-zinc-100 bg-zinc-900/80'
                        : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 pt-3 pb-6 space-y-2 backdrop-blur-2xl ${
            isDark
              ? 'bg-[#09090b]/95 border-zinc-800'
              : 'bg-white/95 border-slate-200 shadow-lg'
          }`}
        >
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/15 to-violet-600/15 text-blue-400 border border-blue-500/20'
                    : isDark
                      ? 'text-zinc-300 hover:bg-zinc-900'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

/**
 * ============================================================================
 * 4. HERO SECTION & INTERACTIVE MERN STACK ARCHITECTURE VISUAL
 * ============================================================================
 */
const HeroSection = ({ isDark, onOpenResume }) => {
  const [activeLayer, setActiveLayer] = useState(0);

  const stackLayers = [
    {
      tag: 'CLIENT LAYER',
      title: 'React.js + Vite + Tailwind CSS',
      detail: 'Responsive bento UIs, Context API state, Recharts analytics & Axios interceptors',
      icon: Layout,
      badge: 'Frontend'
    },
    {
      tag: 'API & AUTH LAYER',
      title: 'Node.js + Express.js + JWT',
      detail: 'RESTful endpoints, dual httpOnly JWT tokens, rate limiting & SHA-256 IP hashing',
      icon: Server,
      badge: 'Backend'
    },
    {
      tag: 'PERSISTENCE LAYER',
      title: 'MongoDB Document Store',
      detail: 'Indexed schemas for users, branded aliases, click telemetry, orders & reviews',
      icon: Database,
      badge: 'Database'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % stackLayers.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [stackLayers.length]);

  const roleWords = portfolioData.personal.title.split(' ');

  const momentumContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15
      }
    }
  };

  const momentumWordVariants = {
    hidden: {
      opacity: 0,
      y: 24,
      scale: 0.94,
      filter: 'blur(6px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        stiffness: 240,
        damping: 16,
        mass: 0.85
      }
    }
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Subtle Ambient Background Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-600/15 to-cyan-500/15 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro, Value Proposition, CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability Badge (No location displayed per user customization) */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium bg-emerald-500/10 border-emerald-500/25 text-emerald-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>{portfolioData.personal.availability}</span>
            </div>

            <div className="space-y-3">
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {portfolioData.personal.name}.
                </span>
              </h1>

              {/* Kinetic Momentum Role Typography */}
              <motion.div
                variants={momentumContainerVariants}
                initial="hidden"
                animate="visible"
                className="pt-1 space-y-2"
              >
                <motion.p
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  style={{ backgroundSize: '200% 200%' }}
                  className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent"
                >
                  {roleWords.map((word, index) => (
                    <motion.span
                      key={`${word}-${index}`}
                      variants={momentumWordVariants}
                      whileHover={{
                        y: -3,
                        scale: 1.04,
                        transition: {
                          type: 'spring',
                          stiffness: 400,
                          damping: 12
                        }
                      }}
                      className="inline-block cursor-default"
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.p>

                {/* AutoWrite Normal Academic & Stack Details */}
                <div
                  className={`text-sm sm:text-base font-medium flex items-center gap-2 ${
                    isDark ? 'text-zinc-300' : 'text-slate-700'
                  }`}
                >
                  <span className="text-cyan-400 font-mono text-xs">&gt;</span>
                  <AutoWriteText
                    phrases={[
                      'MCA Student • Parul University (2025–2027)',
                      'B.Sc (Mathematics) • Jiwaji University',
                      'AWS AI Practitioner – Gold (98%)',
                      'React, Node.js, Express & MongoDB Developer'
                    ]}
                  />
                </div>
              </motion.div>
            </div>

            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
                isDark ? 'text-zinc-400' : 'text-slate-600'
              }`}
            >
              {portfolioData.personal.heroSubtext}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:brightness-110 transition-all shadow-lg shadow-blue-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>View My Projects</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100 hover:border-zinc-700 hover:bg-zinc-800/80'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50 shadow-xs'
                }`}
              >
                <Download className="w-4 h-4 text-blue-500" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'border-zinc-800/80 text-zinc-300 hover:text-white hover:bg-zinc-900/60'
                    : 'border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links & Direct Email */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={portfolioData.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:text-white hover:border-blue-500/40'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-400'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:text-white hover:border-blue-500/40'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-400'
                }`}
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label="Email Sarthak Parashar"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:text-white hover:border-cyan-500/40'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-cyan-500'
                }`}
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="truncate max-w-[210px] sm:max-w-none">
                  {portfolioData.personal.email}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive MERN Stack Architecture Card */}
          <div className="lg:col-span-5">
            <div
              className={`relative rounded-2xl border p-5 sm:p-6 backdrop-blur-xl transition-all ${
                isDark
                  ? 'bg-zinc-900/75 border-zinc-800/90 shadow-2xl shadow-blue-950/20'
                  : 'bg-white/90 border-slate-200/90 shadow-xl shadow-slate-200/60'
              }`}
            >
              {/* Window Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-800/40">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span
                    className={`ml-2 text-xs font-mono ${
                      isDark ? 'text-zinc-400' : 'text-slate-500'
                    }`}
                  >
                    mern-architecture.config.js
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25">
                  <Terminal className="w-3 h-3" />
                  Full-Stack
                </span>
              </div>

              {/* Interactive Stack Layers */}
              <div className="space-y-3">
                {stackLayers.map((layer, index) => {
                  const LayerIcon = layer.icon;
                  const isHighlighted = activeLayer === index;
                  return (
                    <button
                      key={layer.tag}
                      type="button"
                      onClick={() => setActiveLayer(index)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isHighlighted
                          ? isDark
                            ? 'bg-gradient-to-r from-blue-500/15 via-violet-500/10 to-cyan-500/10 border-blue-500/50 shadow-md shadow-blue-500/10'
                            : 'bg-gradient-to-r from-blue-50 via-violet-50/70 to-cyan-50/70 border-blue-400 shadow-sm'
                          : isDark
                            ? 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                            : 'bg-slate-50/80 border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-mono font-semibold tracking-wider text-cyan-400">
                          {layer.tag}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                            isDark
                              ? 'bg-zinc-800 text-zinc-300'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          {layer.badge}
                        </span>
                      </div>
                      <div className="flex items-start gap-3 mt-1.5">
                        <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400 shrink-0 mt-0.5">
                          <LayerIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h2
                            className={`text-sm font-bold ${
                              isDark ? 'text-zinc-100' : 'text-slate-900'
                            }`}
                          >
                            {layer.title}
                          </h2>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              isDark ? 'text-zinc-400' : 'text-slate-600'
                            }`}
                          >
                            {layer.detail}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Certification Highlight Strip */}
              <div
                className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 ${
                  isDark ? 'border-zinc-800/80' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        isDark ? 'text-zinc-200' : 'text-slate-800'
                      }`}
                    >
                      AWS AI Practitioner – Gold
                    </p>
                    <p className="text-[11px] text-amber-400 font-medium">
                      98% Score • NASSCOM FutureSkills Prime
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  MCA &apos;27
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 5. SECTION HEADER COMPONENT
 * ============================================================================
 */
const SectionHeading = ({ eyebrow, title, subtitle, isDark }) => (
  <div className="max-w-2xl mb-12">
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
      <Sparkles className="w-3.5 h-3.5" />
      <span>{eyebrow}</span>
    </div>
    <h2
      className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
        isDark ? 'text-white' : 'text-slate-900'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-3 text-base sm:text-lg leading-relaxed ${
          isDark ? 'text-zinc-400' : 'text-slate-600'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

/**
 * ============================================================================
 * 6. ABOUT ME SECTION (Bento Layout — Accurate, No Invented Work History)
 * ============================================================================
 */
const AboutSection = ({ isDark }) => {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="About Me"
            title="Focused on Clean Architecture & Reliable Web Products."
            subtitle="Combining strong mathematical foundations with practical MERN-stack engineering."
            isDark={isDark}
          />
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Summary Bento Card */}
          <RevealSection className="lg:col-span-7">
            <div
              className={`h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all ${
                isDark
                  ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700'
                  : 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
              }`}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-400">
                  <Braces className="w-4 h-4" />
                  <AutoWriteText
                    phrases={[
                      'MCA Student • Parul University',
                      'Full Stack MERN Learner',
                      'AWS AI Practitioner – Gold (98%)'
                    ]}
                    typingSpeed={50}
                    deletingSpeed={28}
                    pauseDuration={1700}
                  />
                </div>
                <p
                  className={`text-base sm:text-lg leading-relaxed ${
                    isDark ? 'text-zinc-300' : 'text-slate-700'
                  }`}
                >
                  {portfolioData.personal.summary}
                </p>
              </div>

              <div
                className={`mt-8 pt-6 border-t grid grid-cols-2 sm:grid-cols-3 gap-4 ${
                  isDark ? 'border-zinc-800' : 'border-slate-200'
                }`}
              >
                <div>
                  <p className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    3+
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      isDark ? 'text-zinc-400' : 'text-slate-600'
                    }`}
                  >
                    End-to-End Projects
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                    98%
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      isDark ? 'text-zinc-400' : 'text-slate-600'
                    }`}
                  >
                    AWS AI Gold Score
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    MERN
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-0.5 ${
                      isDark ? 'text-zinc-400' : 'text-slate-600'
                    }`}
                  >
                    Primary Stack Focus
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* 2x2 Pillar Bento Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {portfolioData.aboutHighlights.map((item, idx) => (
              <RevealSection key={item.title} delay={idx * 75}>
                <div
                  className={`rounded-2xl border p-5 transition-all ${
                    isDark
                      ? 'bg-zinc-900/50 border-zinc-800/90 hover:border-blue-500/40'
                      : 'bg-white border-slate-200 shadow-xs hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-400 border border-blue-500/20 shrink-0">
                      <IconResolver name={item.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className={`text-sm sm:text-base font-bold ${
                          isDark ? 'text-zinc-100' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-slate-600'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 7. SKILLS SECTION (Categorized Bento Cards — ZERO Fake Percentages)
 * ============================================================================
 */
const SkillsSection = ({ isDark }) => {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools & Technologies I Work With."
            subtitle="Structured across languages, frontend, backend, database, developer tooling, and core CS fundamentals."
            isDark={isDark}
          />
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skillCategories.map((group, idx) => (
            <RevealSection key={group.category} delay={idx * 60}>
              <div
                className={`group h-full rounded-2xl border p-6 transition-all duration-300 ${
                  isDark
                    ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700 hover:-translate-y-1'
                    : 'bg-white border-slate-200 shadow-xs hover:border-slate-300 hover:-translate-y-1'
                }`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`p-2.5 rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-sm`}
                  >
                    <IconResolver name={group.icon} className="w-5 h-5" />
                  </div>
                  <h3
                    className={`text-base sm:text-lg font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                        isDark
                          ? 'bg-zinc-950/80 border-zinc-800 text-zinc-200 group-hover:border-zinc-700'
                          : 'bg-slate-50 border-slate-200 text-slate-700 group-hover:border-slate-300'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 8. FEATURED PROJECTS SECTION (3 Premium Bento/Detail Cards)
 * ============================================================================
 */
const ProjectsSection = ({ isDark, onTriggerLinkNotice }) => {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Full-Stack & Frontend Builds."
            subtitle="Real-world applications demonstrating authentication security, REST API design, analytics visualization, and responsive UI engineering."
            isDark={isDark}
          />
        </RevealSection>

        <div className="space-y-8">
          {portfolioData.projects.map((project, idx) => (
            <RevealSection key={project.id} delay={idx * 80}>
              <article
                className={`group rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                  project.featured
                    ? isDark
                      ? 'bg-gradient-to-br from-zinc-900/90 via-zinc-900/70 to-blue-950/25 border-blue-500/35 hover:border-blue-500/60 shadow-xl shadow-blue-950/15'
                      : 'bg-gradient-to-br from-white via-white to-blue-50/50 border-blue-300/80 hover:border-blue-400 shadow-md'
                    : isDark
                      ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700'
                      : 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  {/* Left: Category, Title, Description & Bullet Features */}
                  <div className="space-y-4 lg:max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                          project.category === 'MERN Stack'
                            ? 'bg-blue-500/15 text-blue-400 border-blue-500/25'
                            : 'bg-violet-500/15 text-violet-400 border-violet-500/25'
                        }`}
                      >
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
                          Flagship Architecture
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-zinc-300' : 'text-slate-600'
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Key Engineering Highlights */}
                    <ul className="space-y-2.5 pt-1">
                      {project.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            isDark ? 'text-zinc-400' : 'text-slate-600'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${
                            isDark
                              ? 'bg-zinc-950/90 border-zinc-800 text-zinc-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: GitHub & Live Demo Action Buttons */}
                  <div className="flex flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3 shrink-0 lg:min-w-[185px]">
                    <a
                      href={project.githubUrl || 'https://github.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Source Code on GitHub"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-blue-500/50 hover:text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-white'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live demo`}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onTriggerLinkNotice(`${project.title} — Live Demo URL`)
                        }
                        aria-label={`${project.title} live demo link pending`}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isDark
                            ? 'bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Demo Pending</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 9. EDUCATION SECTION (ONLY MCA & B.Sc — Class 10th & 12th Removed)
 * ============================================================================
 */
const EducationSection = ({ isDark }) => {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Education"
            title="Academic Background."
            subtitle="Postgraduate computer applications and undergraduate mathematics foundation."
            isDark={isDark}
          />
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.education.map((edu, idx) => (
            <RevealSection key={edu.degree} delay={idx * 100}>
              <div
                className={`h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  isDark
                    ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-violet-500/40'
                    : 'bg-white border-slate-200 shadow-xs hover:border-violet-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-400 border border-violet-500/25">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-3 py-1 rounded-full border ${
                        edu.status === 'Pursuing'
                          ? 'bg-blue-500/15 text-blue-400 border-blue-500/25'
                          : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {edu.degree}
                  </h3>

                  <p
                    className={`text-xs sm:text-base mt-1.5 font-medium ${
                      isDark ? 'text-zinc-300' : 'text-slate-700'
                    }`}
                  >
                    <AutoWriteText
                      phrases={[
                        edu.institution,
                        `${edu.degree} • ${edu.period}`,
                        `${edu.scoreLabel}: ${edu.scoreValue}`
                      ]}
                      typingSpeed={50}
                      deletingSpeed={25}
                      pauseDuration={2000}
                    />
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between ${
                    isDark ? 'border-zinc-800' : 'border-slate-200'
                  }`}
                >
                  <span
                    className={`text-xs uppercase tracking-wider font-semibold ${
                      isDark ? 'text-zinc-400' : 'text-slate-500'
                    }`}
                  >
                    {edu.scoreLabel}
                  </span>
                  <span className="text-base font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 10. CERTIFICATIONS SECTION (6 Cards with Gold 98% Highlight)
 * ============================================================================
 */
const CertificationsSection = ({ isDark }) => {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified Credentials & Training."
            subtitle="Continuous learning across cloud computing, AI fundamentals, Python logic, and full-stack software development."
            isDark={isDark}
          />
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.certifications.map((cert, idx) => (
            <RevealSection key={cert.title} delay={idx * 60}>
              <div
                className={`h-full rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 ${
                  cert.highlight
                    ? isDark
                      ? 'bg-gradient-to-br from-amber-500/10 via-zinc-900/90 to-zinc-900/70 border-amber-500/40 hover:border-amber-400 shadow-lg shadow-amber-500/10'
                      : 'bg-gradient-to-br from-amber-50/90 via-white to-white border-amber-300 hover:border-amber-400 shadow-sm'
                    : isDark
                      ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700'
                      : 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        cert.highlight
                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          : 'bg-blue-500/15 text-blue-400 border-blue-500/20'
                      }`}
                    >
                      <Award className="w-5 h-5" />
                    </div>

                    {cert.badge ? (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        {cert.badge}
                      </span>
                    ) : (
                      <span
                        className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                          isDark
                            ? 'bg-zinc-950 border-zinc-800 text-zinc-400'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        {cert.date}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-base font-bold leading-snug ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {cert.title}
                  </h3>

                  <div
                    className={`mt-2 text-xs sm:text-sm flex items-center justify-between gap-2 ${
                      isDark ? 'text-zinc-400' : 'text-slate-600'
                    }`}
                  >
                    <span className="font-medium">
                      {cert.issuer}
                    </span>
                    <span className="font-mono shrink-0">{cert.date}</span>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 11. CONTACT SECTION (NO Location Card; Honest Client-Side Mailto Draft)
 * ============================================================================
 */
const ContactSection = ({ isDark, onTriggerLinkNotice }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = 'Please enter a clear subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const mailtoSubject = encodeURIComponent(formData.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Sarthak,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}\n(${formData.email.trim()})`
    );

    setSubmittedNotice(true);
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Together."
            subtitle="I'm currently looking for entry-level developer opportunities where I can contribute, learn and build impactful products."
            isDark={isDark}
          />
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Cards (Email, Phone, LinkedIn, GitHub — NO Location) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <RevealSection delay={50}>
              <div
                className={`rounded-2xl border p-5 flex items-center justify-between gap-3 transition-all ${
                  isDark
                    ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-blue-500/40'
                    : 'bg-white border-slate-200 shadow-xs hover:border-blue-400'
                }`}
              >
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="flex items-center gap-3.5 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
                >
                  <div className="p-3 rounded-xl bg-blue-500/15 text-blue-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-zinc-400' : 'text-slate-500'
                      }`}
                    >
                      Email
                    </p>
                    <p
                      className={`text-sm font-bold truncate mt-0.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {portfolioData.personal.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(portfolioData.personal.email, 'email')
                  }
                  aria-label="Copy email address"
                  title="Copy email"
                  className={`p-2 rounded-lg border shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </RevealSection>

            {/* Phone Card */}
            <RevealSection delay={100}>
              <div
                className={`rounded-2xl border p-5 flex items-center justify-between gap-3 transition-all ${
                  isDark
                    ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-cyan-500/40'
                    : 'bg-white border-slate-200 shadow-xs hover:border-cyan-400'
                }`}
              >
                <a
                  href={portfolioData.personal.phoneHref}
                  className="flex items-center gap-3.5 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-zinc-400' : 'text-slate-500'
                      }`}
                    >
                      Phone
                    </p>
                    <p
                      className={`text-sm font-bold mt-0.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {portfolioData.personal.phone}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(portfolioData.personal.phone, 'phone')
                  }
                  aria-label="Copy phone number"
                  title="Copy phone"
                  className={`p-2 rounded-lg border shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </RevealSection>

            {/* LinkedIn & GitHub Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <RevealSection delay={150}>
                <a
                  href={portfolioData.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-2xl border p-5 flex items-center justify-between transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-blue-500/40'
                      : 'bg-white border-slate-200 shadow-xs hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-blue-600/15 text-blue-400">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isDark ? 'text-zinc-400' : 'text-slate-500'
                        }`}
                      >
                        LinkedIn
                      </p>
                      <p
                        className={`text-sm font-bold mt-0.5 ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        Connect professionally
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-500" />
                </a>
              </RevealSection>

              <RevealSection delay={200}>
                <a
                  href={portfolioData.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-2xl border p-5 flex items-center justify-between transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-900/60 border-zinc-800/90 hover:border-violet-500/40'
                      : 'bg-white border-slate-200 shadow-xs hover:border-violet-400'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-violet-500/15 text-violet-400">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isDark ? 'text-zinc-400' : 'text-slate-500'
                        }`}
                      >
                        GitHub
                      </p>
                      <p
                        className={`text-sm font-bold mt-0.5 ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        Explore repositories
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-500" />
                </a>
              </RevealSection>
            </div>
          </div>

          {/* Right Column: Validated Contact Form (Honest mailto: Draft Flow) */}
          <RevealSection className="lg:col-span-7" delay={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`rounded-2xl border p-6 sm:p-8 space-y-5 ${
                isDark
                  ? 'bg-zinc-900/60 border-zinc-800/90'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className={`block text-sm font-semibold mb-2 ${
                      isDark ? 'text-zinc-200' : 'text-slate-800'
                    }`}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark
                        ? 'bg-zinc-950/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-rose-400 mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className={`block text-sm font-semibold mb-2 ${
                      isDark ? 'text-zinc-200' : 'text-slate-800'
                    }`}
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark
                        ? 'bg-zinc-950/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-rose-400 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className={`block text-sm font-semibold mb-2 ${
                    isDark ? 'text-zinc-200' : 'text-slate-800'
                  }`}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Full Stack Developer Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-950/90 border-zinc-800 text-white placeholder-zinc-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
                {errors.subject && (
                  <p role="alert" className="text-xs text-rose-400 mt-1.5">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className={`block text-sm font-semibold mb-2 ${
                    isDark ? 'text-zinc-200' : 'text-slate-800'
                  }`}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Hi Sarthak, we reviewed your MERN projects and would love to discuss an entry-level developer role..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDark
                      ? 'bg-zinc-950/90 border-zinc-800 text-white placeholder-zinc-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-rose-400 mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs sm:text-sm text-blue-300 flex items-start gap-2.5"
                >
                  <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Opening a pre-filled email draft in your default mail client to{' '}
                    <strong className="font-semibold text-white">
                      {portfolioData.personal.email}
                    </strong>
                    . (No third-party form backend is attached—your message goes
                    directly via email.)
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:brightness-110 transition-all shadow-lg shadow-blue-600/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Send className="w-4 h-4" />
                <span>Compose Email Draft</span>
              </button>
            </form>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * 12. FOOTER COMPONENT (NO Location; Includes Dynamic Year & Back to Top)
 * ============================================================================
 */
const Footer = ({ isDark, onTriggerLinkNotice }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`border-t py-12 ${
        isDark
          ? 'bg-[#070709] border-zinc-800/90'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-zinc-800/60">
          {/* Brand Identity */}
          <div className="space-y-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
            >
              {portfolioData.personal.brandLogo}
            </a>
            <p
              className={`text-base font-bold ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {portfolioData.personal.name}
            </p>
            <p
              className={`text-sm ${
                isDark ? 'text-zinc-400' : 'text-slate-600'
              }`}
            >
              {portfolioData.personal.title}
            </p>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={portfolioData.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`p-2.5 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`p-2.5 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:brightness-110 transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
          <p>Built with React, Tailwind CSS &amp; Lucide Icons.</p>
        </div>
      </div>
    </footer>
  );
};

/**
 * ============================================================================
 * 13. RESUME PREVIEW & PRINT/PDF MODAL
 *     Checks for /Sarthak_Parashar_Resume.pdf first; if hosted, opens/downloads
 *     it directly, and also offers a clean recruiter-ready resume preview &
 *     browser print-to-PDF fallback so "Download Resume" always works reliably.
 * ============================================================================
 */
const ResumeModal = ({ isOpen, onClose, isDark }) => {
  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    setPdfStatus('checking');

    fetch(portfolioData.personal.resumePdfPath, { method: 'HEAD' })
      .then((res) => {
        if (!isMounted) return;
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('pdf')) {
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      })
      .catch(() => {
        if (isMounted) setPdfStatus('missing');
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${
          isDark
            ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-800/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-bold">
                Sarthak Parashar — Curriculum Vitae
              </h3>
              <p className="text-xs text-zinc-400">
                Aspiring Full Stack Developer (MERN)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Banner */}
        <div className="mt-5">
          {pdfStatus === 'available' ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-emerald-300">
                Official PDF resume detected at{' '}
                <code className="font-mono">
                  {portfolioData.personal.resumePdfPath}
                </code>
                .
              </p>
              <a
                href={portfolioData.personal.resumePdfPath}
                download="Sarthak_Parashar_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-blue-300">
                Place <code className="font-mono">Sarthak_Parashar_Resume.pdf</code>{' '}
                inside <code className="font-mono">public/</code> for direct static
                PDF download, or print/save this formatted CV right now.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shrink-0"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          )}
        </div>

        {/* Clean Formatted Resume Summary Sheet */}
        <div
          className={`mt-6 rounded-xl border p-6 space-y-5 text-sm ${
            isDark
              ? 'bg-zinc-900/70 border-zinc-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="border-b border-zinc-800/60 pb-4">
            <h4 className="text-xl font-extrabold">
              {portfolioData.personal.name}
            </h4>
            <p className="text-blue-400 font-semibold">
              {portfolioData.personal.title}
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              {portfolioData.personal.email} • {portfolioData.personal.phone}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
              Summary
            </h5>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
              {portfolioData.personal.summary}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
              Key Projects
            </h5>
            <div className="space-y-2.5">
              {portfolioData.projects.map((p) => (
                <div key={p.id}>
                  <p className="font-bold text-xs sm:text-sm">
                    {p.title}{' '}
                    <span className="font-normal text-zinc-400">
                      ({p.techStack.join(', ')})
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-800/60">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                Education
              </h5>
              {portfolioData.education.map((edu) => (
                <div key={edu.degree} className="mb-2">
                  <p className="font-semibold text-xs">{edu.degree}</p>
                  <p className="text-xs text-zinc-400">
                    {edu.institution} ({edu.period}) • {edu.scoreValue}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                Top Certifications
              </h5>
              <ul className="space-y-1 text-xs text-zinc-300">
                {portfolioData.certifications.slice(0, 4).map((c) => (
                  <li key={c.title}>
                    • {c.title} ({c.date})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 14. MAIN APP COMPONENT (Theme Persistence, Active Scrollspy & Layout)
 * ============================================================================
 */
export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('sp_portfolio_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [linkToast, setLinkToast] = useState(null);

  // Persist theme choice & update document title / favicon dynamically
  useEffect(() => {
    try {
      localStorage.setItem('sp_portfolio_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
    document.title = 'Sarthak Parashar | Aspiring Full Stack Developer (MERN)';
  }, [isDark]);

  // Inject custom SP SVG favicon
  useEffect(() => {
    const svgFavicon = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="50%" stop-color="#8b5cf6"/>
            <stop offset="100%" stop-color="#06b6d4"/>
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#09090b"/>
        <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="url(#g)" stroke-width="3"/>
        <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="url(#g)" font-family="system-ui, sans-serif" font-weight="800" font-size="26">SP</text>
      </svg>
    `.trim();
    const link =
      document.querySelector("link[rel*='icon']") ||
      document.createElement('link');
    link.type = 'image/svg+xml';
    link.rel = 'icon';
    link.href = `data:image/svg+xml,${encodeURIComponent(svgFavicon)}`;
    document.head.appendChild(link);
  }, []);

  // Scrollspy for active navbar link highlighting
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = portfolioData.navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(portfolioData.navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(portfolioData.navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const triggerLinkNotice = (label) => {
    setLinkToast(label);
    setTimeout(() => {
      setLinkToast((prev) => (prev === label ? null : prev));
    }, 3600);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-blue-500/30 selection:text-blue-200 ${
        isDark
          ? 'bg-[#09090b] text-zinc-100'
          : 'bg-slate-50/70 text-slate-900'
      }`}
    >
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-blue-600 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={activeSection}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main>
        <HeroSection
          isDark={isDark}
          onOpenResume={() => setResumeModalOpen(true)}
        />
        <AboutSection isDark={isDark} />
        <SkillsSection isDark={isDark} />
        <ProjectsSection
          isDark={isDark}
          onTriggerLinkNotice={triggerLinkNotice}
        />
        <EducationSection isDark={isDark} />
        <CertificationsSection isDark={isDark} />
        <ContactSection isDark={isDark} />
      </main>

      <Footer isDark={isDark} />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        isDark={isDark}
      />

      {/* Non-intrusive Toast Notification for Placeholder Links */}
      {linkToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-blue-500/35 bg-zinc-900/95 text-zinc-100 px-4 py-3 shadow-2xl backdrop-blur-xl flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-white">{linkToast}</p>
            <p className="text-zinc-400 mt-0.5">
              URL placeholder configured in <code className="text-cyan-400">portfolioData</code> — paste your live URL there anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLinkToast(null)}
            aria-label="Dismiss notification"
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}