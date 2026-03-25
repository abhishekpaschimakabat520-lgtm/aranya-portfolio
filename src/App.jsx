import { useState } from 'react';

export default function PersonalWebsite() {
  const skills = [
    {
      name: "React",
      detail: "Modern component-based UI building",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="9" ry="4" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </svg>
      ),
    },
    {
      name: "JavaScript",
      detail: "Interactive frontend logic",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M3 3h18v18H3z" opacity="0.15"/>
          <path d="M8.5 16.5c.6 1 1.6 1.6 2.9 1.6 1.3 0 2.3-.6 2.3-1.7 0-1.2-.9-1.6-2.5-2.3l-.8-.3c-2.2-.9-3.7-2-3.7-4.4 0-2.2 1.7-3.9 4.3-3.9 1.9 0 3.2.6 4.1 2.3l-2.3 1.5c-.5-.9-1-1.2-1.8-1.2-.8 0-1.3.5-1.3 1.2 0 .9.5 1.2 1.7 1.7l.8.3c2.6 1.1 4.1 2.2 4.1 4.7 0 2.7-2.1 4.1-4.9 4.1-2.8 0-4.6-1.3-5.5-3z"/>
        </svg>
      ),
    },
    {
      name: "HTML5 / CSS3",
      detail: "Responsive and structured interfaces",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 3h18l-2 18-7 2-7-2z" />
          <path d="M7 7h10M7 11h10M7 15h6" />
        </svg>
      ),
    },
    {
      name: "Python",
      detail: "Programming fundamentals and logic",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3c3 0 4 1.5 4 3.5V9H8V6.5C8 4.5 9 3 12 3z" />
          <path d="M12 21c-3 0-4-1.5-4-3.5V15h8v2.5c0 2-1 3.5-4 3.5z" />
        </svg>
      ),
    },
    {
      name: "C Programming",
      detail: "Core problem-solving base",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3l8 4v10l-8 4-8-4V7z" />
          <path d="M10 9h4M10 12h4M10 15h4" />
        </svg>
      ),
    },
    {
      name: "UI Design",
      detail: "Premium visual hierarchy and layout sense",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 4h16v16H4z" />
          <path d="M4 9h16M9 4v16" />
        </svg>
      ),
    },
  ];

  const projects = [
    {
      title: "Luxury Portfolio Experience",
      problem: "Normal student portfolios often look generic and forgettable.",
      solution:
        "Built a cinematic portfolio concept with product-grade presentation, depth, and strong personal branding.",
      stack: ["React", "Tailwind CSS"],
    },
    {
      title: "Task Flow Dashboard",
      problem: "Many dashboards feel cluttered and lack visual clarity.",
      solution:
        "Designed a card-driven UI with strong spacing, clean grouping, and premium interaction structure.",
      stack: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "Study Progress System",
      problem: "Tracking multiple learning goals can become chaotic.",
      solution:
        "Created a focused learning tracker concept that makes progress, consistency, and subject planning easier to visualize.",
      stack: ["JavaScript", "UI Design"],
    },
  ];

  const services = [
    {
      title: "Portfolio Websites",
      desc: "Modern personal websites for students, creators, and early professionals who want a stronger digital identity.",
    },
    {
      title: "Landing Page Design",
      desc: "Clean high-end landing pages with structured layout, premium visual style, and strong readability.",
    },
    {
      title: "Frontend UI Build",
      desc: "Responsive frontend implementation for interface ideas, portfolio pages, and clean web experiences.",
    },
  ];

  const stats = [
    ["BCA Student", "Future-focused builder"],
    ["Frontend + UI", "Design-driven learning path"],
    ["Open to Work", "Internships, freelance, collaborations"],
  ];

  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hello Aranya Abhishek,%0D%0A%0D%0AFrom: ${formData.email || 'Not provided'}%0D%0A%0D%0A${formData.message || ''}`
    );
    window.location.href = `mailto:aranyaabhishek07@gmail.com?subject=${subject}&body=${body}`;
  };

  const socialLinks = [
    {
      name: "Instagram",
      hint: "@psychic_abhishek",
      href: "https://www.instagram.com/psychic_abhishek?igsh=MWIxa2xyN2ZzZGF2bg==",
      accent:
        "bg-[linear-gradient(135deg,#f9a8d4,#c084fc,#7dd3fc)] shadow-[0_8px_25px_rgba(236,72,153,0.4)] hover:border-pink-300/30",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="h-5 w-5">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" fill="white" stroke="none" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      hint: "+91 6371885975",
      href: "https://wa.me/916371885975",
      accent:
        "bg-[linear-gradient(135deg,#22c55e,#4ade80,#16a34a)] shadow-[0_8px_25px_rgba(34,197,94,0.4)] hover:border-green-300/30",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-5 w-5">
          <path d="M20.5 3.5A11.8 11.8 0 0012 0C5.4 0 0 5.4 0 12c0 2.1.5 4.1 1.5 5.9L0 24l6.3-1.6A11.8 11.8 0 0012 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 22c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A9.8 9.8 0 012.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 7 2.9 1.9 1.9 2.9 4.4 2.9 7 0 5.4-4.4 9.9-9.8 9.9zm5.4-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-.2.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 5 4.3.7.3 1.3.5 1.8.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.1-.3-.2-.6-.3z" />
        </svg>
      ),
    },
    {
      name: "Gmail",
      hint: "aranyaabhishek07@gmail.com",
      href: "mailto:aranyaabhishek07@gmail.com",
      accent:
        "bg-[linear-gradient(135deg,#60a5fa,#3b82f6,#1d4ed8)] shadow-[0_8px_25px_rgba(59,130,246,0.4)] hover:border-blue-300/30",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-5 w-5">
          <path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v1.5l-10 6.25L2 5.5V4zm0 3.236l8.824 5.515a2 2 0 002.352 0L22 7.236V20a2 2 0 01-2 2H4a2 2 0 01-2-2V7.236z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#04050b] text-white selection:bg-cyan-300/30">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatY {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
        @keyframes driftA {
          0%,100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(22px,-18px,0) scale(1.06); }
        }
        @keyframes driftB {
          0%,100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(-20px,16px,0) scale(1.04); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseGlow {
          0%,100% { opacity: .35; filter: blur(70px); }
          50% { opacity: .78; filter: blur(95px); }
        }
        @keyframes locationPulse {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.6); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.8; }
        }
        .location-glow::before {
          content: '';
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(56,189,248,0.8), transparent 70%);
          animation: locationPulse 2s infinite;
        }
        .hero-gradient {
          background: linear-gradient(90deg,#ffffff 0%,#d6f6ff 20%,#7dd3fc 42%,#c4b5fd 68%,#f9a8d4 84%,#ffffff 100%);
          background-size: 240% 240%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 9s ease infinite;
        }
        .glass {
          background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 18px 60px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.06);
        }
        .glass-strong {
          background: linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04));
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          box-shadow: 0 28px 90px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .neo {
          background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.025));
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.07), 0 16px 50px rgba(0,0,0,0.28);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }
        .float-y { animation: floatY 7s ease-in-out infinite; }
        .drift-a { animation: driftA 9s ease-in-out infinite; }
        .drift-b { animation: driftB 11s ease-in-out infinite; }
        .spin-slow { animation: spinSlow 24s linear infinite; }
        .spin-reverse { animation: spinSlow 18s linear infinite reverse; }
        .pulse-glow { animation: pulseGlow 7s ease-in-out infinite; }
        .tilt {
          transition: transform .5s ease, box-shadow .5s ease, border-color .35s ease;
          transform-style: preserve-3d;
        }
        .tilt:hover {
          transform: translateY(-10px) rotateX(8deg) rotateY(-8deg) scale(1.02);
          box-shadow: 0 30px 90px rgba(0,0,0,0.38), 0 0 40px rgba(96,165,250,0.08);
          border-color: rgba(125,211,252,0.24);
        }
        .tilt-right {
          transition: transform .5s ease, box-shadow .5s ease, border-color .35s ease;
          transform-style: preserve-3d;
        }
        .tilt-right:hover {
          transform: translateY(-10px) rotateX(8deg) rotateY(8deg) scale(1.02);
          box-shadow: 0 30px 90px rgba(0,0,0,0.38), 0 0 40px rgba(196,181,253,0.10);
          border-color: rgba(196,181,253,0.24);
        }
      `}</style>

      <div className="fixed inset-0 -z-30 bg-[radial-gradient(circle_at_12%_14%,rgba(56,189,248,0.16),transparent_20%),radial-gradient(circle_at_88%_12%,rgba(139,92,246,0.15),transparent_22%),radial-gradient(circle_at_50%_85%,rgba(236,72,153,0.10),transparent_22%),linear-gradient(180deg,#04050b_0%,#08111f_42%,#04050b_100%)]" />
      <div className="fixed inset-0 -z-20 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_82%)]" />
      <div className="pulse-glow fixed left-[4%] top-20 -z-10 h-80 w-80 rounded-full bg-cyan-400/14" />
      <div className="pulse-glow fixed right-[6%] top-[12%] -z-10 h-[26rem] w-[26rem] rounded-full bg-violet-500/14" />
      <div className="pulse-glow fixed bottom-0 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-pink-500/10" />

      <header className="fixed top-0 left-0 w-full z-50 px-4 pt-4">
        <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-[1.7rem] border border-white/10 px-6 py-4">
          <div>
            <div className="text-lg font-semibold uppercase tracking-[0.3em]">ARANYA ABHISHEK</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.35em] text-slate-400">Future Under Construction</div>
            <div className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-slate-500">
              <span className="relative flex h-3 w-3 items-center justify-center location-glow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-3 w-3 relative z-10">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 4.25 5.25 10.17 6.2 11.2.44.47 1.16.47 1.6 0C13.75 19.17 19 13.25 19 9c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
                </svg>
              </span>
              India • Odisha • Puri
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
            {[
              { label: 'About', href: '#about' },
              { label: 'Skills', href: '#skills' },
              { label: 'Projects', href: '#projects' },
              { label: 'Services', href: '#services' },
              { label: 'Contact', href: '#connect' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="transition duration-300 hover:text-cyan-200">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[linear-gradient(90deg,#7dd3fc,#60a5fa,#a78bfa,#f9a8d4)] px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_14px_35px_rgba(96,165,250,0.28)] transition duration-300 hover:-translate-y-1"
          >
            Let’s Connect
          </a>
        </div>
      </header>

      <div className="h-24" />
      <main>
        <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-20 md:pt-28 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
          <div>
            <div className="glass inline-flex items-center gap-3 rounded-full border border-cyan-200/10 px-5 py-2 text-[11px] uppercase tracking-[0.36em] text-cyan-100">
              <span>✦</span>
              Built Different
            </div>

            <h1 className="mt-7 text-5xl font-semibold leading-[0.88] tracking-tight md:text-7xl xl:text-[6.3rem]">
              You just found
              <span className="hero-gradient mt-2 block">ARANYA ABHISHEK</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Not just learning — I’m building something that feels real, sharp, and impossible to ignore 🗿
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-2xl bg-[linear-gradient(90deg,#7dd3fc,#60a5fa,#a78bfa,#f9a8d4)] px-8 py-4 font-semibold text-slate-950 shadow-[0_18px_45px_rgba(96,165,250,0.28)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
              >
                See My Work
              </a>
              <a
                href="#contact"
                className="glass rounded-2xl border border-white/10 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
              >
                Work With Me
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3" style={{ perspective: '1400px' }}>
              {stats.map(([title, text], index) => (
                <div key={title} className={`${index === 1 ? 'tilt-right' : 'tilt'} neo rounded-[1.6rem] border border-white/10 p-5`}>
                  <div className="text-base font-semibold text-white">{title}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-400">{text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center" style={{ perspective: '1800px' }}>
            <div className="spin-slow absolute h-[38rem] w-[38rem] rounded-full border border-cyan-200/10 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
            <div className="spin-reverse absolute h-[30rem] w-[30rem] rounded-full border border-violet-200/10" />
            <div className="drift-a absolute left-10 top-10 h-28 w-28 rounded-[2rem] border border-cyan-200/10 bg-cyan-300/10 blur-sm" />
            <div className="drift-b absolute bottom-10 right-8 h-32 w-32 rounded-full border border-violet-200/10 bg-violet-300/10 blur-sm" />

            <div className="relative w-full max-w-[38rem]" style={{ transformStyle: 'preserve-3d' }}>
              <div className="float-y glass-strong relative rounded-[2.6rem] border border-white/10 p-5" style={{ transform: 'rotateX(10deg) rotateY(-12deg)' }}>
                <div className="rounded-[2.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,17,32,0.97),rgba(8,12,24,0.92))] p-7 md:p-8">
                  <div className="mb-6 flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-300/90" />
                    <span className="h-3 w-3 rounded-full bg-amber-300/90" />
                    <span className="h-3 w-3 rounded-full bg-emerald-300/90" />
                  </div>

                  <div className="relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(34,211,238,0.06),rgba(196,181,253,0.05),rgba(244,114,182,0.05))] p-6">
                    <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl" />
                    <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-pink-400/10 blur-2xl" />
                    <div className="text-[11px] uppercase tracking-[0.34em] text-cyan-200">Core Identity</div>
                    <div className="mt-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      <span className="relative flex h-3 w-3 items-center justify-center location-glow">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-3 w-3 relative z-10">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 4.25 5.25 10.17 6.2 11.2.44.47 1.16.47 1.6 0C13.75 19.17 19 13.25 19 9c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
                        </svg>
                      </span>
                      Badagaon • 752002
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold">ARANYA ABHISHEK</h2>
                    <p className="mt-3 leading-7 text-slate-300">
                      BCA student focused on frontend development, modern UI, clean experiences, and building a portfolio that feels cinematic, premium, and opportunity-ready.
                    </p>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.7rem] border border-cyan-200/10 bg-cyan-300/[0.08] p-5">
                      <div className="text-[11px] uppercase tracking-[0.3em] text-cyan-100">Current Focus</div>
                      <div className="mt-3 text-2xl font-semibold">Frontend UI</div>
                      <div className="mt-2 text-sm leading-6 text-slate-300">Responsive design, modern layout, premium visual structure</div>
                    </div>
                    <div className="rounded-[1.7rem] border border-violet-200/10 bg-violet-300/[0.07] p-5">
                      <div className="text-[11px] uppercase tracking-[0.3em] text-violet-100">Primary Goal</div>
                      <div className="mt-3 text-2xl font-semibold">Real Opportunities</div>
                      <div className="mt-2 text-sm leading-6 text-slate-300">Internships, freelance work, and practical career growth</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="neo absolute -bottom-6 -left-6 rounded-[1.6rem] border border-white/10 px-5 py-4" style={{ transform: 'translateZ(70px) rotate(-7deg)' }}>
                <div className="text-[11px] uppercase tracking-[0.26em] text-slate-400">Approach</div>
                <div className="mt-2 text-lg font-semibold text-cyan-200">BUILT DIFFERENT</div>
              </div>

              <div className="neo absolute -right-6 top-10 rounded-[1.6rem] border border-white/10 px-5 py-4" style={{ transform: 'translateZ(85px) rotate(8deg)' }}>
                <div className="text-[11px] uppercase tracking-[0.26em] text-slate-400">Focus</div>
                <div className="mt-2 text-lg font-semibold text-violet-200">ALWAYS IMPROVING</div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">About</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Always Learning.
                <span className="mt-2 block text-slate-300">Building. Improving</span>
              </h2>
            </div>

            <div className="glass rounded-[2rem] border border-white/10 p-8 text-lg leading-8 text-slate-300">
              I am currently pursuing BCA while strengthening my foundation in programming, frontend development, and interface design. I enjoy turning ideas into structured digital experiences and improving my work every day. My long-term goal is to build websites and products that feel modern, clear, and professionally polished.
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Skills</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Capabilities I am actively building.</h2>
            </div>
            <p className="max-w-xl leading-7 text-slate-400">
              A realistic but strong snapshot of the tools and areas I am developing with consistency.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1500px' }}>
            {skills.map((skill, index) => (
              <div key={skill.name} className={`${index % 2 ? 'tilt-right' : 'tilt'} neo rounded-[1.8rem] border border-white/10 p-6`}>
                <div className="flex items-center gap-3 text-xl font-semibold">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(125,211,252,0.18),rgba(196,181,253,0.16))] border border-white/10 text-cyan-200 shadow-[0_10px_30px_rgba(125,211,252,0.12)] group-hover:scale-105 transition">
                  {skill.icon}
                </span>
                  {skill.name}
                </div>
                <div className="mt-3 text-sm leading-6 text-slate-400">{skill.detail}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Projects</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Proof of my growing ability.</h2>
            </div>
            <p className="max-w-xl leading-7 text-slate-400">
              These projects show problem solving, design thinking, and the direction of my frontend work.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3" style={{ perspective: '1600px' }}>
            {projects.map((project, index) => (
              <div key={project.title} className={`${index === 1 ? 'tilt-right' : 'tilt'} glass-strong rounded-[2rem] border border-white/10 p-7`}>
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-white/[0.05] px-4 py-3 text-lg text-cyan-200">0{index + 1}</div>
                  <div className="text-[11px] uppercase tracking-[0.26em] text-slate-400">Featured Project</div>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{project.title}</h3>
                <div className="mt-5 text-sm font-medium text-slate-200">Problem</div>
                <p className="mt-2 leading-7 text-slate-300">{project.problem}</p>
                <div className="mt-5 text-sm font-medium text-slate-200">Solution</div>
                <p className="mt-2 leading-7 text-slate-300">{project.solution}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Services</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">What I can offer.</h2>
            </div>
            <p className="max-w-xl leading-7 text-slate-400">
              Beginner-friendly services positioned for freelance work, student projects, and digital identity building.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3" style={{ perspective: '1500px' }}>
            {services.map((service, index) => (
              <div key={service.title} className={`${index % 2 ? 'tilt-right' : 'tilt'} neo rounded-[2rem] border border-white/10 p-7`}>
                <h3 className="text-2xl font-semibold">{service.title}</h3>
                <p className="mt-5 leading-7 text-slate-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="connect" className="scroll-mt-32 mx-auto max-w-7xl px-6 pt-10">
          <div className="flex flex-wrap justify-center gap-4 pb-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={`group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-slate-200 transition hover:-translate-y-1 hover:bg-white/[0.06] ${link.name === 'Instagram' ? 'hover:border-pink-300/30' : ''} ${link.name === 'WhatsApp' ? 'hover:border-green-300/30' : ''} ${link.name === 'Gmail' ? 'hover:border-blue-300/30' : ''}`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${link.accent}`}>
                  {link.icon}
                </span>
                <span className="text-sm font-medium group-hover:text-white">{link.name}</span>
                <span className="hidden text-xs text-slate-300 group-hover:block">{link.hint}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 pt-10">
          <div className="glass-strong rounded-[2.5rem] border border-white/10 p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Contact</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Let’s build something powerful.</h2>
                <p className="mt-6 max-w-xl leading-8 text-slate-300">
                  I am open to internships, beginner freelance work, collaborations, and opportunities where I can learn while delivering value through clean digital experiences.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="neo w-full rounded-2xl border border-white/10 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-300/30"
                />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="neo w-full rounded-2xl border border-white/10 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-300/30"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity"
                  required
                  rows={5}
                  className="neo min-h-[120px] w-full rounded-2xl border border-white/10 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-300/30"
                />
                <button type="submit" className="w-full rounded-2xl bg-[linear-gradient(90deg,#7dd3fc,#60a5fa,#a78bfa,#f9a8d4)] py-4 font-semibold text-slate-950 shadow-[0_18px_45px_rgba(96,165,250,0.30)] transition duration-300 hover:-translate-y-1 hover:scale-[1.01]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-8 pt-2">
        <div className="glass mx-auto flex max-w-7xl flex-col gap-4 rounded-[1.7rem] border border-white/10 px-6 py-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-medium text-slate-200">ARANYA ABHISHEK</div>
            <div className="mt-1">Open to internships, freelance work, and real-world opportunities.</div>
          </div>
          <div className="uppercase tracking-[0.22em] text-slate-500">Learning • Building • Growing</div>
        </div>
      </footer>
    </div>
  );
}
