import React, { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const techItems = [
  {
    name: 'Astro',
    color: '#FF5D01',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    )
  },
  {
    name: 'Vue',
    color: '#41B883',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 3h3.5L12 14.2 18.5 3H22L12 21 2 3zm4.5 0h3L12 7.5 14.5 3h3L12 12 6.5 3z"/>
      </svg>
    )
  },
  {
    name: 'React',
    color: '#00d8f6',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 9a3 3 0 100 6 3 3 0 000-6zm0-7c-5 0-9.2 1.3-11.4 3.3-.4.4-.7.8-.9 1.3-.4.8-.4 1.7 0 2.5.5 1 1.4 1.9 2.7 2.7-.4.8-.6 1.7-.6 2.6 0 1.9.9 3.7 2.4 5 1.5 1.3 3.6 2.1 6 2.4-.3.9-.4 1.8-.4 2.7 0 2.8 1.8 5 4.5 5.5 1 .2 2 .1 3-.3 1.9-.8 3.3-2.3 4-4.2.8.3 1.7.5 2.6.5 2.8 0 5-1.8 5.5-4.5.2-1 .1-2-.3-3-.8-1.9-2.3-3.3-4.2-4 .3-.8.5-1.7.5-2.6 0-2.8-1.8-5-4.5-5.5-1-.2-2-.1-3 .3-1.9.8-3.3 2.3-4 4.2-.8-.3-1.7-.5-2.6-.5zm0 1.5c2.3 0 4.4.8 5.9 2.2 1.5 1.4 2.3 3.3 2.3 5.4 0 2.1-.8 4-2.3 5.4-1.5 1.4-3.6 2.2-5.9 2.2s-4.4-.8-5.9-2.2C4.6 18.1 3.8 16.2 3.8 14.1c0-2.1.8-4 2.3-5.4 1.5-1.4 3.6-2.2 5.9-2.2z"/>
      </svg>
    )
  },
  {
    name: 'TypeScript',
    color: '#00d8f6',
    svg: (
      <span className="font-bold text-sm bg-[#00d8f6]/20 text-[#00d8f6] border border-[#00d8f6]/40 px-1.5 py-0.5 rounded leading-none group-hover:scale-110 transition-transform">TS</span>
    )
  },
  {
    name: 'Tailwindcss',
    color: '#00d8f6',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6c-3 0-5.5 1.5-6.5 4.5 1-1.5 2.5-2 4-1.5 1 .3 1.7 1.1 2.5 1.9C13.3 12.2 14.8 14 18 14c3 0 5.5-1.5 6.5-4.5-1 1.5-2.5 2-4 1.5-1-.3-1.7-1.1-2.5-1.9C16.7 7.8 15.2 6 12 6zm-6 8c-3 0-5.5 1.5-6.5 4.5 1-1.5 2.5-2 4-1.5 1 .3 1.7 1.1 2.5 1.9 1.3 1.3 2.8 3.1 6 3.1 3 0 5.5-1.5 6.5-4.5-1 1.5-2.5 2-4 1.5-1-.3-1.7-1.1-2.5-1.9C10.7 15.8 9.2 14 6 14z"/>
      </svg>
    )
  },
  {
    name: 'Next',
    color: '#f1f5f9',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.8 17.5l-6.2-8.3v8.3H9.8V6.5h1.8l6.2 8.3V6.5h1.8v11h-1.8z"/>
      </svg>
    )
  },
  {
    name: 'Nodejs',
    color: '#00f59b',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l10 5.8v11.6L12 25.2 2 19.4V7.8L12 2zm0 2.3L4.2 8.8v8.9L12 22.1l7.8-4.5V8.8L12 4.3z"/>
      </svg>
    )
  },
  {
    name: 'HTML5',
    color: '#E34F26',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.6 5.3H5l.4 4.4h11.2l-.4 4.5-4.2 1.2-4.2-1.2-.2-2.7H3.9l.4 5.3 7.7 2.1 7.7-2.1 1-11.2z"/>
      </svg>
    )
  },
  {
    name: 'CSS3',
    color: '#00d8f6',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.6 5.3H5l.4 4.4h11.2l-.4 4.5-4.2 1.2-4.2-1.2-.2-2.7H3.9l.4 5.3 7.7 2.1 7.7-2.1 1-11.2z"/>
      </svg>
    )
  },
  {
    name: 'JavaScript',
    color: '#F7DF1E',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22 17.5c0-2.8-1.7-4.1-4.2-4.1-1.3 0-2.3.5-2.8 1.2l1.6 1c.3-.5.7-.8 1.2-.8 1 0 1.6.5 1.6 1.4v.1c-.5-.3-1.2-.4-1.9-.4-2 0-3.3 1.1-3.3 2.7 0 1.5 1.1 2.5 2.6 2.5 1.2 0 2-.6 2.4-1.4h.1v1.2H22v-3.4zm-2.6 2.1c0 .8-.7 1.3-1.6 1.3-.8 0-1.3-.4-1.3-1.1 0-.7.6-1.1 1.4-1.1.6 0 1.1.1 1.5.3v.6zM7.5 12h2.7v7.2c0 1.6-.9 2.5-2.5 2.5-1.1 0-2-.5-2.4-1.2l1.8-1.1c.2.4.4.6.7.6.4 0 .7-.2.7-.8V12z"/>
      </svg>
    )
  },
  {
    name: 'Git',
    color: '#F05032',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.6 10.6L10.6 2.6c.8-.8 2.1-.8 2.8 0l1.9 1.9-2.5 2.5c-.6-.2-1.3-.1-1.8.4-.5.5-.6 1.2-.4 1.8L8.2 11.6c-.6-.2-1.3-.1-1.8.4-.7.7-.7 1.9 0 2.6.7.7 1.9.7 2.6 0 .5-.5.6-1.2.4-1.8l2.4-2.4c.6.2 1.3.1 1.8-.4.5-.5.6-1.2.4-1.8l2.5-2.5 5.9 5.9c.8.8.8 2.1 0 2.8l-8 8c-.8.8-2.1.8-2.8 0l-8.8-8.8c-.8-.8-.8-2.1 0-2.8z"/>
      </svg>
    )
  },
  {
    name: 'Supabase',
    color: '#00f59b',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.2 0v10.9h9.1L8.5 24v-10.9H0L13.2 0z"/>
      </svg>
    )
  },
  {
    name: 'Mysql',
    color: '#00d8f6',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    )
  },
  {
    name: 'Bash',
    color: '#00f59b',
    svg: (
      <svg className="h-7 w-auto object-contain opacity-70 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm2 4l4 4-4 4m6 0h6"/>
      </svg>
    )
  }
];

export default function App() {
  const [navWidth, setNavWidth] = useState('80%');
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Terminal Typing & Booting State
  const aboutSectionRef = useRef(null);
  const [terminalStage, setTerminalStage] = useState('idle'); // idle -> typing -> loading -> ready
  const [commandText, setCommandText] = useState('');
  const fullCommand = 'about $alramim --profile --specs';

  // Readme Modal State
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [modalReadme, setModalReadme] = useState('');
  const [isReadmeLoading, setIsReadmeLoading] = useState(false);

  // Dynamic GitHub Repositories Telemetry (Languages & Metadata from GitHub API)
  const [repoMetadata, setRepoMetadata] = useState({});

  useEffect(() => {
    const fetchGitHubMetadata = async () => {
      try {
        const res = await fetch('https://api.github.com/users/alramim07/repos?per_page=100');
        if (res.ok) {
          const data = await res.json();
          const metaMap = {};
          data.forEach(r => {
            // Determine primary languages/stack from GitHub API
            const lang = r.language === 'Blade' ? 'PHP / Laravel' : (r.language || 'Software');
            metaMap[r.name] = {
              language: lang,
              stars: r.stargazers_count,
              topics: r.topics || []
            };
          });
          setRepoMetadata(metaMap);
        }
      } catch (err) {
        console.error('GitHub API metadata fetch error:', err);
      }
    };

    fetchGitHubMetadata();
  }, []);

  const openReadmeModal = async (project) => {
    setActiveModalProject(project);
    setIsReadmeLoading(true);
    setModalReadme('');
    try {
      const res = await fetch(`https://raw.githubusercontent.com/alramim07/${project.repo}/main/README.md`);
      if (res.ok) {
        let text = await res.text();
        // Automatically resolve relative image URLs to raw GitHub URLs so images load perfectly
        const rawBase = `https://raw.githubusercontent.com/alramim07/${project.repo}/main/`;
        // Replace markdown relative image paths: ![alt](path) where path does not start with http
        text = text.replace(/!\[(.*?)\]\((?!http)(.*?)\)/g, (match, alt, src) => {
          const cleanSrc = src.replace(/^\.?\//, '');
          return `![${alt}](${rawBase}${cleanSrc})`;
        });
        // Replace html relative image paths: <img src="path"
        text = text.replace(/<img(.*?)src=["'](?!http)(.*?)["']/g, (match, before, src) => {
          const cleanSrc = src.replace(/^\.?\//, '');
          return `<img${before}src="${rawBase}${cleanSrc}"`;
        });
        setModalReadme(text);
      } else if (project.fallbackReadme) {
        setModalReadme(project.fallbackReadme);
      } else {
        setModalReadme(`### ${project.title}\n\n${project.desc}\n\n*Repository link:* [GitHub Repo](${project.githubUrl})`);
      }
    } catch {
      if (project.fallbackReadme) {
        setModalReadme(project.fallbackReadme);
      } else {
        setModalReadme(`### ${project.title}\n\n${project.desc}\n\n*Repository link:* [GitHub Repo](${project.githubUrl})`);
      }
    } finally {
      setIsReadmeLoading(false);
    }
  };

  const closeReadmeModal = () => {
    setActiveModalProject(null);
    setModalReadme('');
  };

  // Lock body scroll and prevent scroll chaining when Readme modal is open
  useEffect(() => {
    if (activeModalProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModalProject]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          
          if (scrollY > 10 && docHeight > 0) {
            setIsScrolling(true);
            // Page length dependent progressive shrink:
            const scrollFraction = Math.min(Math.max(scrollY / docHeight, 0), 1);
            // Smooth easing curve
            const progress = Math.min(Math.pow(scrollFraction * 1.8, 0.85), 1);
            
            const baseWidth = typeof window !== 'undefined' ? window.innerWidth * 0.8 : 1000;
            // Target width adapts to content width (~500px) with comfortable breathing room
            const targetWidth = Math.min(500, window.innerWidth - 32);
            const currentWidth = baseWidth - (baseWidth - targetWidth) * progress;
            
            if (window.innerWidth >= 768) {
              setNavWidth(`${currentWidth}px`);
            } else {
              setNavWidth('94%');
            }
          } else {
            setIsScrolling(false);
            setNavWidth('80%');
          }

          // Scroll-spy for section-wise active green dot
          const sectionIds = ['home', 'about', 'skills', 'projects', 'experience'];
          let currentActive = 'home';
          if (scrollY < 80) {
            currentActive = 'home';
          } else if (docHeight > 0 && scrollY >= docHeight - 60) {
            currentActive = 'experience';
          } else {
            const triggerOffset = window.innerHeight * 0.35;
            for (const id of sectionIds) {
              const el = document.getElementById(id);
              if (el && el.getBoundingClientRect().top <= triggerOffset) {
                currentActive = id;
              }
            }
          }
          setActiveSection(currentActive);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for About Section auto-typing trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && terminalStage === 'idle') {
          setTerminalStage('typing');
        }
      },
      { threshold: 0.3 }
    );

    if (aboutSectionRef.current) {
      observer.observe(aboutSectionRef.current);
    }
    return () => observer.disconnect();
  }, [terminalStage]);

  // Terminal Typing Animation Effect
  useEffect(() => {
    if (terminalStage === 'typing') {
      let index = 0;
      const interval = setInterval(() => {
        if (index <= fullCommand.length) {
          setCommandText(fullCommand.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setTerminalStage('loading');
            setTimeout(() => {
              setTerminalStage('ready');
            }, 1200);
          }, 400);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [terminalStage]);

  return (
    <div className="bg-[#07090e] text-[#f1f5f9] min-h-screen sm:px-28 lg:px-20 px-9 flex flex-col justify-between overflow-x-hidden">
      
      {/* 1. Fully Adaptive Dynamic Morphing Navigation */}
      <div className="fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none pt-4 md:pt-6 px-4">
        <nav 
          id="main-nav" 
          style={{ width: navWidth }}
          className={`pointer-events-auto transition-[background-color,border-color,box-shadow,padding,border-radius] duration-300 ease-out border ${
            isScrolling 
              ? 'scrolling px-6 md:px-8 py-2 md:py-2.5 rounded-full' 
              : 'bg-transparent border-transparent px-8 py-3 rounded-2xl'
          }`}
        >
          <div className="w-full flex justify-center items-center">
            <ul className="flex items-center justify-center whitespace-nowrap gap-5 sm:gap-7 md:gap-8 transition-all duration-300">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'skills', label: 'Skills' },
                { id: 'projects', label: 'Projects' },
                { id: 'experience', label: 'Experience' }
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="flex-none">
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-center gap-2 text-xs md:text-sm font-medium transition-colors group ${
                        isActive ? 'text-[#f1f5f9]' : 'text-[#8892b0] hover:text-[#00d8f6]'
                      }`}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_10px_#00f59b]"></span>
                      )}
                      <span className={isActive ? 'group-hover:text-[#00f59b] transition-colors' : ''}>
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      {/* 2. Hero Section */}
      <section className="text-[#f1f5f9] mt-12 md:mt-0 flex flex-col justify-center" id="home">
        <div className="max-w-5xl mx-auto w-full space-y-8 pt-16 md:pt-28 pb-8">
          
          {/* Main Hero Text Left */}
          <div className="text-left space-y-4">
            <p className="text-md md:text-lg text-[#00d8f6] font-mono tracking-wider">// Hi, I'm Al Ramim</p>
            
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-8 md:gap-4">
              <h1 className="text-white text-5xl md:text-6xl font-extrabold text-pretty leading-none tracking-tight">
                Software <br /> 
                <span className="bg-gradient-to-r from-white via-slate-200 to-[#8892b0] bg-clip-text text-transparent">
                  Developer
                </span>
              </h1>
              
              <div className="flex flex-col gap-6">
                <p className="text-md md:text-2xl text-[#8892b0] leading-relaxed">
                  Transforming ideas into interactive and seamless digital experiences with cutting-edge{' '}
                  <span className="text-[#00f59b] font-semibold drop-shadow-[0_0_12px_rgba(0,245,155,0.4)]">backend</span> development.
                </p>

                {/* Direct "Call Now" Button */}
                <div>
                  <a 
                    href="tel:+8801590015140"
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#0d1118]/80 border border-[#00f59b]/30 text-white font-mono text-sm hover:border-[#00f59b] hover:text-[#00f59b] hover:shadow-[0_0_25px_rgba(0,245,155,0.25)] hover:bg-[#00f59b]/5 transition-all duration-300 group"
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f59b] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00f59b]"></span>
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#00f59b] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex justify-start gap-3 pt-3 md:pt-6">
              <a 
                target="_blank" 
                rel="noreferrer"
                href="https://github.com/alramim07" 
                aria-label="GitHub" 
                className="text-[#8892b0] hover:text-[#00f59b] transition duration-300 ease-in-out border border-white/10 hover:border-[#00f59b]/50 p-3.5 rounded-xl bg-[#0d1118]/80 hover:bg-[#00f59b]/10 hover:shadow-[0_0_15px_rgba(0,245,155,0.15)] hover:-translate-y-0.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                  <path d="M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z"/>
                </svg>
              </a>

              <a 
                target="_blank" 
                rel="noreferrer"
                href="https://www.linkedin.com/in/al-ramim/" 
                aria-label="LinkedIn" 
                className="text-[#8892b0] hover:text-[#00d8f6] transition duration-300 ease-in-out border border-white/10 hover:border-[#00d8f6]/50 p-3.5 rounded-xl bg-[#0d1118]/80 hover:bg-[#00d8f6]/10 hover:shadow-[0_0_15px_rgba(0,216,246,0.15)] hover:-translate-y-0.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                  <path d="M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z"/>
                </svg>
              </a>

              <a 
                href="mailto:sakibramim4@gmail.com" 
                aria-label="Email" 
                className="text-[#8892b0] hover:text-[#00f59b] transition duration-300 ease-in-out border border-white/10 hover:border-[#00f59b]/50 p-3.5 rounded-xl bg-[#0d1118]/80 hover:bg-[#00f59b]/10 hover:shadow-[0_0_15px_rgba(0,245,155,0.15)] hover:-translate-y-0.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="m18.73 5.41l-1.28 1L12 10.46L6.55 6.37l-1.28-1A2 2 0 0 0 2 7.05v11.59A1.36 1.36 0 0 0 3.36 20h3.19v-7.72L12 16.37l5.45-4.09V20h3.19A1.36 1.36 0 0 0 22 18.64V7.05a2 2 0 0 0-3.27-1.64"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Tech Ticker Strip */}
          <div className="relative overflow-x-hidden pt-4 pb-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#07090e] to-transparent z-20"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#07090e] to-transparent z-20"></div>
            
            <div className="flex animate-scroll w-max will-change-transform">
              {[...techItems, ...techItems].map((item, index) => (
                <div key={index} className="flex items-center gap-2 pr-12 md:pr-20 group transition-all duration-300">
                  {item.svg}
                  <span className="text-lg font-medium text-[#8892b0] whitespace-nowrap group-hover:text-[#f1f5f9] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. About Section with Linux Cyber Terminal & Green Radar Grid Animation */}
      <section id="about" ref={aboutSectionRef} className="pt-8 pb-20 border-t border-white/5 scroll-mt-20">
        <div className="max-w-5xl mx-auto w-full space-y-10">
          
          {/* Section Heading matching iPortfolio style */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b]"></span>
              <span className="font-mono text-sm text-[#00f59b] tracking-wider uppercase">// INFO</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">About Me</h2>
            <div className="w-16 h-1 bg-[#00d8f6] rounded-full mb-6"></div>
            <p className="text-[#8892b0] text-base md:text-lg max-w-3xl leading-relaxed">
              Specialized in high-concurrency backend pipelines, distributed transactional architectures, and cryptographic licensing protocols.
            </p>
          </div>

          {/* 2-Column Layout: Left Photo Card (3 cols) + Right Wide Linux Terminal (9 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Photo Card */}
            <div className="lg:col-span-4 xl:col-span-3 rounded-2xl overflow-hidden border border-white/10 bg-[#0d1118]/80 p-2.5 shadow-2xl relative group">
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#07090e] flex flex-col justify-end p-5 border border-white/5">
                {/* Real User Photo */}
                <img 
                  src="/about-al-ramim.jpg" 
                  alt="Al Ramim" 
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Cyber Gradient Overlay on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/40 to-transparent"></div>

                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00f59b]/20 text-[#00f59b] border border-[#00f59b]/35 shadow-[0_0_8px_rgba(0,245,155,0.2)]">
                    Software Engineer
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-wide">Al Ramim</h3>
                  <p className="text-xs font-mono text-[#00d8f6]">alramim@yahoo.com</p>
                </div>
              </div>
            </div>

            {/* Right: WIDER Linux Terminal */}
            <div className="lg:col-span-8 xl:col-span-9 rounded-2xl border border-[#00f59b]/30 overflow-hidden shadow-[0_0_35px_rgba(0,245,155,0.1)]">
              
              {/* Terminal Window Top Bar */}
              <div className="bg-[#090d14] px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-white/10 flex items-center justify-between font-mono text-xs text-[#8892b0]">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ff5f56]"></span>
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#27c93f]"></span>
                  <span className="ml-1 sm:ml-2 text-white/80 font-semibold text-[11px] sm:text-xs">ramim@arch-linux:~</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-[#00f59b] animate-pulse"></span>
                  <span className="text-[#00f59b] hidden sm:inline">BASH_SESSION: ACTIVE</span>
                  <span className="text-[#00f59b] sm:hidden">ACTIVE</span>
                </div>
              </div>

              {/* Terminal Interactive Body */}
              <div className="radar-grid-bg p-4 sm:p-6 md:p-7 min-h-[360px] font-mono relative flex flex-col justify-between overflow-x-hidden">
                
                {/* Command Line Prompt */}
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#00f59b] mb-4">
                    <span className="text-[#00d8f6]">ramim@archlinux</span>
                    <span className="text-white/60">:</span>
                    <span className="text-[#a855f7]">~</span>
                    <span className="text-white/80">$</span>
                    <span className="text-white font-bold break-all sm:break-normal">{commandText}</span>
                    {terminalStage === 'typing' && (
                      <span className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#00f59b] animate-pulse inline-block"></span>
                    )}
                  </div>

                  {/* Loading State Animation */}
                  {terminalStage === 'loading' && (
                    <div className="py-8 flex flex-col items-center justify-center space-y-3">
                      <div className="flex items-center gap-2 text-[#00f59b] text-sm sm:text-base font-bold tracking-wider sm:tracking-widest animate-pulse text-center">
                        <span className="w-2 h-2 rounded-full bg-[#00f59b]"></span>
                        <span>Loading Al Ramim's Info.....</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#8892b0]">Decompressing encrypted profile data...</p>
                    </div>
                  )}

                  {/* Ready State: Render Specs Ledger */}
                  {terminalStage === 'ready' && (
                    <div className="animate-fadeIn space-y-5">
                      
                      {/* Sub-Title */}
                      <div className="border-b border-[#00f59b]/20 pb-3">
                        <h4 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wide">
                          Software Engineer.
                        </h4>
                        <p className="text-[11px] sm:text-xs text-[#8892b0] mt-1 leading-relaxed">
                          Designing robust APIs, scalable databases, and high-performance server-side systems.
                        </p>
                      </div>

                      {/* Clean Stacked Specs Ledger with breathing room and height */}
                      <div className="space-y-3.5 text-xs md:text-sm">
                        
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                          <div className="flex items-center gap-2 sm:min-w-[140px] flex-none">
                            <span className="text-[#00f59b] font-bold">&gt;</span>
                            <span className="text-[#8892b0] font-semibold">Languages:</span>
                          </div>
                          <span className="text-white font-medium">PHP, JavaScript, TypeScript, Dart, Kotlin, SQL, Bash</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                          <div className="flex items-center gap-2 sm:min-w-[140px] flex-none">
                            <span className="text-[#00f59b] font-bold">&gt;</span>
                            <span className="text-[#8892b0] font-semibold">Databases:</span>
                          </div>
                          <span className="text-white font-medium">MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Supabase</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                          <div className="flex items-center gap-2 sm:min-w-[140px] flex-none">
                            <span className="text-[#00f59b] font-bold">&gt;</span>
                            <span className="text-[#8892b0] font-semibold">Frameworks:</span>
                          </div>
                          <span className="text-[#00d8f6] font-medium">Laravel 11/12, Reverb, Flutter, Express.js, React, Filament</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                          <div className="flex items-center gap-2 sm:min-w-[140px] flex-none">
                            <span className="text-[#00f59b] font-bold">&gt;</span>
                            <span className="text-[#8892b0] font-semibold">Security &amp; Auth:</span>
                          </div>
                          <span className="text-white font-medium">RBAC, Sanctum, Socialite, HMAC, JWT</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2.5 border-t border-white/5">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[#00f59b] font-bold flex-none">&gt;</span>
                            <span className="text-[#8892b0] font-semibold flex-none">Location:</span>
                            <span className="text-white font-medium truncate">Bangladesh</span>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-[#00f59b] font-bold flex-none">&gt;</span>
                            <span className="text-[#8892b0] font-semibold flex-none">Availability:</span>
                            <span className="text-[#00f59b] font-medium flex items-center gap-1.5 whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] animate-ping flex-none"></span>
                              <span>Available for Contracts</span>
                            </span>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-[#00f59b] font-bold flex-none">&gt;</span>
                            <span className="text-[#8892b0] font-semibold flex-none">Email:</span>
                            <a href="mailto:alramim@yahoo.com" className="text-[#00d8f6] hover:underline truncate">alramim@yahoo.com</a>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-[#00f59b] font-bold flex-none">&gt;</span>
                            <span className="text-[#8892b0] font-semibold flex-none">Phone:</span>
                            <a href="tel:+8801590015140" className="text-[#00f59b] hover:underline whitespace-nowrap">+8801590015140</a>
                          </div>
                        </div>

                      </div>

                      {/* Footer Note */}
                      <div className="pt-3 border-t border-white/5 text-[10px] sm:text-[11px] text-[#8892b0]/70 flex justify-between items-center font-mono">
                        <span>[PROCESS_STATUS: 200_OK]</span>
                        <span>SESSION_AUTHENTICATED</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Idle instruction prompt if not yet scrolled */}
                {terminalStage === 'idle' && (
                  <div className="text-center py-12 text-[#8892b0]/50 text-xs">
                    // Scroll down to initiate terminal diagnostic session...
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. Skills Progress Section (iPortfolio Layout with Cyber-Linux Telemetry Styling) */}
      <section id="skills" className="py-20 border-t border-white/5 scroll-mt-20">
        <div className="max-w-5xl mx-auto w-full space-y-10">
          
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00d8f6] shadow-[0_0_8px_#00d8f6]"></span>
              <span className="font-mono text-sm text-[#00d8f6] tracking-wider uppercase">// PROFICIENCY</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">Skills</h2>
            <div className="w-16 h-1 bg-[#00f59b] rounded-full mb-6"></div>
            <p className="text-[#8892b0] text-base md:text-lg max-w-3xl leading-relaxed">
              Quantitative proficiency scores evaluated across 30+ production repositories, microservices, and architectural implementations.
            </p>
          </div>

          {/* 2-Column Progress Meter Grid matching iPortfolio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            
            {/* Left Column */}
            <div className="space-y-6">
              
              {/* PHP & Modern Laravel */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">PHP 8.2+ / LARAVEL / WORDPRESS</span>
                  <span className="text-[#00f59b] font-semibold">92%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '92%' }}></div>
                </div>
              </div>

              {/* Relational Databases (MySQL / PostgreSQL) */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">MYSQL / POSTGRESQL / SCHEMA DESIGN</span>
                  <span className="text-[#00f59b] font-semibold">88%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '88%' }}></div>
                </div>
              </div>

              {/* REST APIs & Webhooks */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">REST APIs / WEBSOCKETS / HMAC</span>
                  <span className="text-[#00f59b] font-semibold">85%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '85%' }}></div>
                </div>
              </div>

              {/* NoSQL & Cloud DB (MongoDB, Supabase) */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">REDIS / MONGODB / SUPABASE</span>
                  <span className="text-[#00f59b] font-semibold">80%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '80%' }}></div>
                </div>
              </div>

            </div>

            {/* Right Column */}
            <div className="space-y-6">
              
              {/* Security & Authentication */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">RBAC / SANCTUM / JWT SECURITY</span>
                  <span className="text-[#00f59b] font-semibold">86%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '86%' }}></div>
                </div>
              </div>

              {/* JavaScript & Node.js Runtime */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">JAVASCRIPT / NODE.JS / EXPRESS</span>
                  <span className="text-[#00f59b] font-semibold">82%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '82%' }}></div>
                </div>
              </div>

              {/* Linux, Bash & Git Workflow */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">LINUX / NGINX / DOCKER / BASH</span>
                  <span className="text-[#00f59b] font-semibold">84%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '84%' }}></div>
                </div>
              </div>

              {/* React & Admin UI (Filament, Tailwind) */}
              <div>
                <div className="flex justify-between items-center mb-2 font-mono text-sm">
                  <span className="font-bold text-white tracking-wide">FLUTTER / KOTLIN / REACT / TAILWIND</span>
                  <span className="text-[#00f59b] font-semibold">75%</span>
                </div>
                <div className="w-full h-2.5 bg-[#141923] rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#00d8f6] to-[#00f59b] rounded-full shadow-[0_0_12px_rgba(0,245,155,0.4)] transition-all duration-1000" style={{ width: '75%' }}></div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. Projects Showcase Section with Live GitHub README Modal */}
      <section id="projects" className="py-20 border-t border-white/5 scroll-mt-20">
        <div className="max-w-5xl mx-auto w-full space-y-10">
          
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b]"></span>
              <span className="font-mono text-sm text-[#00f59b] tracking-wider uppercase">// PORTFOLIO</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">Projects</h2>
            <div className="w-16 h-1 bg-[#00d8f6] rounded-full mb-6"></div>
            <p className="text-[#8892b0] text-base md:text-lg max-w-3xl leading-relaxed">
              Production engineering systems, custom WordPress enterprise plugins, cloud infrastructure tools, and API architectures synced directly from GitHub.
            </p>
          </div>

          {/* Project Cards Grid (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Field Tracker (Backend & Admin)',
                repo: 'field-tracker',
                tech: 'Laravel 12 / Reverb',
                tag: 'Real-Time GPS Telemetry',
                desc: 'Enterprise live location tracking, duty-session management, Reverb WebSockets live map, and multi-sheet XLSX reporting.',
                githubUrl: 'https://github.com/alramim07/field-tracker',
                isPrivate: true,
                fallbackReadme: `# Field Tracker\n\nAn enterprise-grade **live location tracking, duty-session management, and operational reporting** platform built for field teams across any designation or department.\n\n> **Transparency by design:** Field Tracker is **not** an attendance or covert surveillance tool. Tracking is explicit, session-based, and visible to employees through an active Android foreground service notification.\n\n## Stack\n- **Backend & WebSockets:** Laravel 12, Sanctum, Laravel Reverb, MariaDB/MySQL\n- **Admin Console:** React, Tailwind CSS, OpenStreetMap & Google Maps\n\n## Key Capabilities\n- **Authorized Device Binding:** Employees log in via Sanctum Bearer token and bind a single authorized Android device with admin unbind controls.\n- **Explicit Duty Sessions:** Server-authoritative normal duty expiry plus optional Extra Duty extension with automatic midnight closure.\n- **Live Map via Reverb WebSockets:** Real-time employee markers, reverse-geocoded place names, and offline-during-duty tail timers.\n- **Monthly Reporting & Journey Analytics:** Chronological GPS stop clustering with stay duration, travel distance, route map modal, and multi-sheet \`.xlsx\` export.\n- **RBAC & Security Hardening:** Granular role/permission management, rate-limited login/location ingestion, and dynamic branding.`
              },
              {
                title: 'Field Tracker Mobile',
                repo: 'field-tracker-mobile',
                tech: 'Flutter / Kotlin FGS',
                tag: 'Android Foreground Telemetry',
                desc: 'Official Flutter & native Kotlin Android foreground service app with offline GPS buffering, backoff retry, and force updates.',
                githubUrl: 'https://github.com/alramim07/field-tracker-mobile',
                isPrivate: true,
                fallbackReadme: `# Field Tracker — Mobile App\n\nOfficial Flutter & native Kotlin Android employee tracking application for **Field Tracker**.\n\n## Features\n- **Authentication & Device Binding:** Login via Email or Staff ID + Password with Sanctum Bearer token and automatic device registration (\`ANDROID_ID\` UUID).\n- **Native Android Foreground Service:** Reliable Kotlin-based GPS collection (\`TrackingForegroundService.kt\`) with battery-optimized sampling, 30s batch flush, local offline buffering (up to 500 points), exponential backoff retry, and \`BOOT_COMPLETED\` / \`onTaskRemoved\` auto-resume.\n- **Mandatory Permission Gate:** Ensures Location, Background Location, Notifications, and Unrestricted Battery Optimization are granted before tracking.\n- **Live Map & Reverse Geocoding:** OpenStreetMap (\`flutter_map\`) with cached reverse-geocoded place names and daily travel history date-range picker.\n- **In-App Force Update & Dynamic Branding:** Syncs System Name, Company Logo, and downloads/installs APK updates directly in-app.`
              },
              {
                title: 'FlipTheLense',
                repo: 'flipthelense',
                tech: 'React 19 / Node / Mongo',
                tag: 'Full-Stack & CMS Engine',
                desc: 'Cinematic video editing studio platform with Elementor-grade dynamic builders and multi-tier showcase.',
                githubUrl: 'https://github.com/alramim07/flipthelense'
              },
              {
                title: 'LicenceBot Helper',
                repo: 'LicenceBot-Helper-Plugin',
                tech: 'WooCommerce / API',
                tag: 'Cryptographic Licensing',
                desc: 'Automated software licensing management with RSA/HMAC verification & secure remote update pipeline.',
                githubUrl: 'https://github.com/alramim07/LicenceBot-Helper-Plugin'
              },
              {
                title: 'Product Meta & SEO Engine',
                repo: 'product-meta-seo-plugin-for-wp-woocommerce',
                tech: 'WordPress / PHP',
                tag: 'High-Scale Meta Schema',
                desc: 'Deep WooCommerce specification engine with dynamic attribute indexing and structured JSON-LD schema.',
                githubUrl: 'https://github.com/alramim07/product-meta-seo-plugin-for-wp-woocommerce'
              },
              {
                title: 'FastSpring Unified WP Plugin',
                repo: 'fastspring-unified-wp-plugin',
                tech: 'PHP / Webhooks',
                tag: 'Payment Gateway',
                desc: 'Enterprise FastSpring checkout, webhook signature reconciliation, and order fulfillment pipeline.',
                githubUrl: 'https://github.com/alramim07/fastspring-unified-wp-plugin'
              },
              {
                title: 'Server Manager',
                repo: 'server-manager',
                tech: 'Laravel 12 / DevOps',
                tag: 'Fleet Infrastructure',
                desc: 'Real-time Linux server fleet telemetry, CPU/Memory telemetry daemon, and remote execution terminal.',
                githubUrl: 'https://github.com/alramim07/server-manager'
              },
              {
                title: 'Tools Management System',
                repo: 'tools-management-system',
                tech: 'Laravel 12 / Filament',
                tag: 'Inventory & Auditing',
                desc: 'Enterprise tool asset tracking with barcode ledger, RBAC access roles, and transactional audit trails.',
                githubUrl: 'https://github.com/alramim07/tools-management-system'
              },
              {
                title: 'Sairox CMS',
                repo: 'sairox',
                tech: 'Laravel / Filament',
                tag: 'Headless Architecture',
                desc: 'Modular themed CMS engine with lightning-fast routing, decoupled API endpoints, and plugin extensions.',
                githubUrl: 'https://github.com/alramim07/sairox'
              }
            ].map((p, idx) => (
              <div 
                key={idx}
                className="group relative rounded-xl border border-white/10 bg-[#0d1118]/80 backdrop-blur-sm overflow-hidden flex flex-col justify-between hover:border-[#00f59b]/40 hover:shadow-[0_10px_30px_rgba(0,245,155,0.08)] transition-all duration-300"
              >
                {/* Image Cover Container: Direct OpenGraph with High Reliability & Cyber Fallback */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#07090e]">
                  {p.isPrivate ? (
                    <div className="w-full h-full radar-grid-bg p-5 flex flex-col justify-between border-b border-white/5 relative">
                      <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] text-[#00d8f6]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00d8f6] animate-pulse"></span>
                        <span>PRIVATE_ARCHITECTURE</span>
                      </div>
                      <div className="space-y-1 my-auto">
                        <div className="font-mono text-xs text-[#8892b0]">alramim07 /</div>
                        <div className="font-mono text-lg font-extrabold text-white tracking-tight truncate">{p.repo}</div>
                      </div>
                      <div className="font-mono text-[10px] text-[#00f59b]/80 flex items-center justify-between">
                        <span>// {p.tag}</span>
                        <span>VERIFIED</span>
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={`https://opengraph.githubassets.com/2/alramim07/${p.repo}`} 
                      onError={(e) => {
                        if (!e.currentTarget.dataset.triedOg1) {
                          e.currentTarget.dataset.triedOg1 = 'true';
                          e.currentTarget.src = `https://opengraph.githubassets.com/1/alramim07/${p.repo}`;
                        } else if (!e.currentTarget.dataset.triedOg3) {
                          e.currentTarget.dataset.triedOg3 = 'true';
                          e.currentTarget.src = `https://opengraph.githubassets.com/3/alramim07/${p.repo}`;
                        }
                      }}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  
                  {/* Dynamic GitHub Language / Stack Badge (Cyber Green Pill Tag) */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded bg-[#07090e]/90 text-[#00f59b] border border-[#00f59b]/35 shadow-[0_0_10px_rgba(0,245,155,0.2)] backdrop-blur-md flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_6px_#00f59b]"></span>
                      <span>{repoMetadata[p.repo]?.language || p.tech}</span>
                    </span>
                  </div>

                  {/* Dark Glass Overlay with Action Buttons on Hover */}
                  <div className="absolute inset-0 bg-[#07090e]/85 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center gap-3 z-20">
                    <p className="text-xs text-[#8892b0] line-clamp-2 px-2 font-mono">
                      {p.tag}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      {/* Description Button (triggers GitHub README modal) */}
                      <button
                        onClick={() => openReadmeModal(p)}
                        className="px-4 py-2 rounded-lg bg-[#00f59b] hover:bg-[#00f59b]/90 text-[#07090e] font-semibold text-xs transition-all shadow-[0_0_15px_rgba(0,245,155,0.4)] flex items-center gap-1.5 cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
                          <path d="M6 6h10"/>
                          <path d="M6 10h10"/>
                        </svg>
                        <span>Description</span>
                      </button>

                      {/* External Repo Link */}
                      <a 
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                        title="View on GitHub"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Meta */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#00d8f6] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#8892b0] mt-1.5 leading-relaxed line-clamp-2">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#8892b0]">
                    <span>alramim07/{p.repo}</span>
                    <button 
                      onClick={() => openReadmeModal(p)}
                      className="text-[#00f59b] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>README</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Production Engineering Experience (Cyber Circuit Timeline) */}
      <section id="experience" className="py-20 border-t border-white/5 scroll-mt-20">
        <div className="max-w-5xl mx-auto w-full space-y-12">
          
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00d8f6] shadow-[0_0_8px_#00d8f6]"></span>
              <span className="font-mono text-sm text-[#00d8f6] tracking-wider uppercase">// CAREER</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">Engineering Experience</h2>
            <div className="w-16 h-1 bg-[#00f59b] rounded-full mb-6"></div>
            <p className="text-[#8892b0] text-base md:text-lg max-w-3xl leading-relaxed">
              Architecting mission-critical backend systems, custom cryptographic protocols, and high-concurrency transactional pipelines across freelance contracts &amp; enterprise platforms.
            </p>
          </div>

          {/* Timeline Container with Circuit Track */}
          <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-12 before:absolute before:top-0 before:bottom-0 before:left-[-1px] before:w-[2px] before:bg-gradient-to-b before:from-[#00f59b] before:via-[#00d8f6] before:to-transparent">
            {[
              {
                period: 'SEP 2026 — PRESENT',
                status: 'LIVE / ACTIVE',
                role: 'Sub-Assistant Engineer',
                company: 'PRAN-RFL Group (Vision Emporium)',
                location: 'Dhaka',
                summary: 'Lead daily operations for Vision Care, the dedicated after-sales service at the Vision Emporium showroom.',
                deliverables: [
                  'Manage end-to-end customer service ticketing, warranty claims, diagnostics, and technical issue resolution to maintain high customer satisfaction.',
                  'Coordinate and schedule field technician operations, tracking repair timelines and ensuring service-level adherence.',
                  'Oversee spare parts inventory, requisitions, and vendor/MIS coordination for timely component fulfillment.'
                ],
                stack: ['Service Operations', 'Warranty & Ticketing', 'MIS Coordination', 'Inventory Control', 'Diagnostics']
              },
              {
                period: 'FEB 2026 — SEP 2026',
                status: 'COMPLETED',
                role: 'Software Engineer',
                company: 'TIC Limited',
                location: 'Rajshahi',
                summary: 'Develop and maintain PHP and WordPress applications supporting e-commerce, POS, CRM, CMS, server management, employee attendance, and productivity management.',
                deliverables: [
                  'Architected and implemented FastSpring Split Gateway, a WordPress/WooCommerce payment gateway plugin supporting multiple payment methods.',
                  'Designed and developed Eazyproo Product Meta, a standalone WooCommerce plugin adding customizable product meta tabs and structured product information sections.',
                  'Designed and developed Licencebot Helper Plugin to automate delivery of Windows, Microsoft Office, and game license keys from licencebot.com.',
                  'Recovered and secured 15+ WordPress websites affected by malware and SQL injection attacks.',
                  'Recovered VPS servers following DDoS attacks and maintained ongoing server security.',
                  'Set up and configured Mailcow email server infrastructure.',
                  'Performed PHP, Laravel, and WordPress performance optimization to improve website speed and production performance.'
                ],
                stack: ['PHP 8.x', 'Laravel', 'WordPress / WooCommerce', 'Linux VPS', 'Mailcow', 'DDoS & Malware Recovery']
              },
              {
                period: 'FEB 2020 — OCT 2024',
                status: 'FOUNDATION',
                role: 'Software Engineer',
                company: 'Qnic IT',
                location: 'Rajshahi',
                summary: 'Developed and maintained multiple production PHP and WordPress websites with a focus on speed and technical SEO.',
                deliverables: [
                  'Developed and maintained multiple PHP and WordPress websites.',
                  'Optimized website performance and maintained SEO-friendly implementations.',
                  'Completed IntakeSEO, a digital marketing service agency website.'
                ],
                stack: ['PHP', 'WordPress', 'MySQL', 'SEO Optimization', 'Performance Tuning']
              }
            ].map((exp, idx) => (
              <div key={idx} className="relative group">
                
                {/* Circuit Node Dot with Glow */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[#07090e] border-2 border-[#00f59b] group-hover:border-[#00d8f6] group-hover:scale-125 transition-all shadow-[0_0_12px_#00f59b] flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00f59b] group-hover:bg-[#00d8f6]"></div>
                  </div>
                </div>

                {/* Experience Card */}
                <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-[#0d1118]/80 backdrop-blur-md hover:border-[#00f59b]/40 hover:shadow-[0_15px_35px_rgba(0,245,155,0.06)] transition-all duration-300 space-y-5">
                  
                  {/* Top Bar: Timeline Period & Live Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-[#00d8f6] font-semibold">
                        {exp.period}
                      </span>
                      <span className="text-[#8892b0]">/ {exp.location}</span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-semibold border ${
                      exp.status.includes('LIVE') 
                        ? 'bg-[#00f59b]/10 text-[#00f59b] border-[#00f59b]/30 shadow-[0_0_8px_rgba(0,245,155,0.2)]'
                        : 'bg-white/5 text-[#8892b0] border-white/10'
                    }`}>
                      {exp.status}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#00f59b] transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-[#00d8f6] font-mono text-sm mt-1">
                      @ {exp.company}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-[#8892b0] text-sm md:text-base leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Deliverables Bullet Points */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {exp.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
                        <span className="text-[#00f59b] font-mono select-none mt-0.5">&gt;</span>
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    {exp.stack.map((tech, tIdx) => (
                      <span 
                        key={tIdx}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#07090e] border border-white/10 text-slate-300 group-hover:border-[#00f59b]/30 group-hover:text-[#00f59b] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Extras & "Have a project in mind? Let's talk." */}
      <section id="extras" className="py-24 border-t border-white/5 scroll-mt-20">
        <div className="max-w-5xl mx-auto w-full space-y-16">
          
          {/* Extras Narrative Header & Story */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-[#00f59b] uppercase">// Extras</span>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>

            <p className="text-slate-300 text-lg md:text-xl font-normal leading-relaxed max-w-4xl">
              Outside the day job of scaling backend architectures and designing cryptographic protocols, I build developer tooling to simplify complex cloud fleet telemetries. I am deeply obsessed with high-throughput systems, zero-loss ACID guarantees, and clean decoupled microservices. When I step away from the terminal, you will usually find me researching modern distributed algorithms, exploring hardware-level optimization, or enjoying strategic gaming.
            </p>
          </div>

          {/* Bold "Have a project in mind? Let's talk." Direct Contact Link */}
          <div className="pt-8 border-t border-white/5 space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Have a project in mind? <br />
              <span className="bg-gradient-to-r from-white via-slate-200 to-[#00f59b] bg-clip-text text-transparent">
                Let&apos;s talk.
              </span>
            </h2>

            <div>
              <a 
                href="mailto:alramim@yahoo.com"
                className="text-2xl sm:text-3xl md:text-4xl font-mono text-[#8892b0] hover:text-[#00f59b] transition-colors duration-300 inline-block border-b-2 border-transparent hover:border-[#00f59b] pb-1"
              >
                alramim@yahoo.com
              </a>
            </div>

            {/* Direct Action "Call Now" Button */}
            <div className="pt-2">
              <a 
                href="tel:+8801590015140"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#00f59b]/10 hover:bg-[#00f59b]/20 border border-[#00f59b]/40 text-[#00f59b] hover:text-white font-mono text-sm font-semibold tracking-wider transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,245,155,0.25)] hover:-translate-y-0.5 group cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#00f59b] animate-pulse shadow-[0_0_8px_#00f59b]"></span>
                <svg className="w-4 h-4 text-[#00f59b] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Minimalist Futuristic Footer */}
          <div className="pt-16 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-xs text-[#8892b0]">
            <div>
              &copy; {new Date().getFullYear()} Al Ramim. All rights reserved.
            </div>

            <div className="flex items-center gap-6">
              <a 
                href="https://github.com/alramim07" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#00f59b] transition-colors"
              >
                GitHub
              </a>
              <a 
                href="https://www.linkedin.com/in/al-ramim/" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#00d8f6] transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="mailto:alramim@yahoo.com"
                className="hover:text-[#00f59b] transition-colors"
              >
                Email
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 8. GitHub-Exact README Modal */}
      {activeModalProject && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all overscroll-none"
          onClick={closeReadmeModal}
        >
          
          <div 
            className="w-full max-w-4xl max-h-[88vh] rounded-xl border border-white/10 bg-[#0d1117] text-[#c9d1d9] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header matching GitHub Repo Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#161b22]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-white font-mono text-sm font-semibold">
                  <svg className="w-4 h-4 text-[#00f59b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
                    <path d="M6 6h10"/>
                    <path d="M6 10h10"/>
                  </svg>
                  <span>README.md</span>
                </div>
                <span className="text-xs text-[#8892b0] font-mono hidden sm:inline">
                  — alramim07/{activeModalProject.repo}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a 
                  href={activeModalProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 text-xs rounded-md bg-[#21262d] hover:bg-[#30363d] text-white border border-white/10 font-mono transition-colors flex items-center gap-1.5"
                >
                  <span>Open on GitHub</span>
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>

                {/* Close Button */}
                <button 
                  onClick={closeReadmeModal}
                  className="p-1.5 rounded-md hover:bg-white/10 text-[#8892b0] hover:text-white transition-colors cursor-pointer"
                  title="Close"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body / GitHub Markdown Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-4 custom-scrollbar text-sm md:text-base leading-relaxed overscroll-contain">
              {isReadmeLoading ? (
                <div className="py-20 flex flex-col items-center justify-center space-y-4">
                  <div className="w-8 h-8 rounded-full border-2 border-[#00f59b] border-t-transparent animate-spin"></div>
                  <p className="font-mono text-sm text-[#00f59b]">Fetching raw README from GitHub...</p>
                </div>
              ) : (
                <div className="readme-content prose prose-invert max-w-none prose-headings:text-white prose-headings:font-bold prose-h1:text-2xl prose-h1:border-b prose-h1:border-white/10 prose-h1:pb-2 prose-h2:text-xl prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-1.5 prose-h3:text-lg prose-p:text-[#c9d1d9] prose-a:text-[#58a6ff] hover:prose-a:underline prose-code:text-[#00f59b] prose-code:bg-[#161b22] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[#161b22] prose-pre:border prose-pre:border-white/10 prose-li:text-[#c9d1d9] prose-img:rounded-lg prose-table:border-collapse prose-th:border prose-th:border-white/20 prose-th:p-2 prose-td:border prose-td:border-white/10 prose-td:p-2">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {modalReadme}
                  </ReactMarkdown>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-white/10 bg-[#161b22] flex justify-between items-center text-xs font-mono text-[#8892b0]">
              <span>Branch: main</span>
              <button
                onClick={closeReadmeModal}
                className="px-4 py-1.5 rounded bg-[#21262d] hover:bg-[#30363d] text-white font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
