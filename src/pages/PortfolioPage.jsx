import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ExternalLink, Sparkles, X, Activity, Award } from "lucide-react";
import gsap from "gsap";

function PortfolioPage() {
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    // GSAP grid card animation
    gsap.fromTo(
      ".port-card",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, [filter]);

  const projects = [
    {
      id: 1,
      title: "Nova CRM Ecosystem",
      category: "web",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "A fully custom client relationship suite optimized for multi-currency transactions and fast indexing.",
      tools: ["React", "Fastify", "PostgreSQL", "Docker", "Tailwind CSS"],
      metrics: "34% improvement in lead response rate",
      caseStudy: "The client wanted a lightweight dashboard to manage operations across 3 offices. We engineered a micro-frontends application using React and a high-performance Fastify API layer, migrating 2.4 million rows of legacy SQL database with zero uptime loss.",
      client: "NovaCorp Inc",
      year: "2025",
    },
    {
      id: 2,
      title: "Zenith NLP Agent",
      category: "ai",
      image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Autonomous retrieval-augmented chatbot integrated with internal Slack directories and wiki portals.",
      tools: ["Python", "FastAPI", "Pinecone DB", "LangChain", "OpenAI APIs"],
      metrics: "82% reduction in repetitive IT support tickets",
      caseStudy: "Designed to index millions of pages of product instruction wikis, this agent utilizes Pinecone vector indexing to supply context-aware responses, resolving common support tasks instantly and handing over complex incidents to agents dynamically.",
      client: "Zenith Software",
      year: "2026",
    },
    {
      id: 3,
      title: "Pulse Fitness App",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Cross-platform workout companion app featuring biometric synchronization and location mapping.",
      tools: ["React Native", "Firebase Auth", "Node.js", "Express", "MongoDB"],
      metrics: "120k+ Active PlayStore downloads",
      caseStudy: "Pulse needed a native feel while maintaining single-codebase velocity. We designed a React Native app with native modules to link with wearable systems, tracking user cardiac stats and rendering interactive graphical analytics.",
      client: "Pulse Group",
      year: "2024",
    },
    {
      id: 4,
      title: "Orion Server Migrator",
      category: "cloud",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Full automated migration of monolithic server systems to GCP microservices architecture.",
      tools: ["Terraform", "Google Cloud EKS", "GitHub Actions", "Docker"],
      metrics: "58% decrease in monthly cloud hosting cost",
      caseStudy: "Orion's legacy setup struggled under sudden traffic spikes. We codified their infrastructure using Terraform, transferring resources to Kubernetes containers on Google Cloud Platform, setting up deployment gates and telemetry dashboards.",
      client: "Orion Ventures",
      year: "2025",
    },
    {
      id: 5,
      title: "Apex FinTech Platform",
      category: "web",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Stock trading interface built to scale with real-time WebSockets integration.",
      tools: ["Vite", "React", "WebSockets", "Redis Cache", "PostgreSQL"],
      metrics: "Sub-millisecond data push latency",
      caseStudy: "Created to support 15,000 active tickers concurrently, Apex operates with low-latency event systems, compiling pricing vectors in Redis and pushing clean, real-time updates directly to our customized canvas chart engine.",
      client: "Apex Capital",
      year: "2026",
    },
    {
      id: 6,
      title: "Aura Smart Assistant",
      category: "ai",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400",
      desc: "Voice control dashboard for smart IoT devices with edge-model speech synthesis.",
      tools: ["Python", "PyTorch", "TensorFlow", "React Native", "C++"],
      metrics: "99.4% accuracy in speech classification",
      caseStudy: "Designed to operate offline on custom low-compute boards, the speech system implements quantized PyTorch models directly inside local code controllers, activating systems with minimal battery drain.",
      client: "Aura Smart Home",
      year: "2025",
    },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Title */}
      <section className="pt-36 pb-12 max-w-7xl mx-auto px-6 text-center">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
          <Award className="h-3.5 w-3.5" /> Case Studies
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-tight">
          Proof in <span className="text-gradient-orange">Performance</span>
        </h1>
        <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
          Explore our client portfolio. We don't just compile code; we craft technology that delivers measurable growth.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-10">
          {[
            { id: "all", name: "All Projects" },
            { id: "web", name: "Web Systems" },
            { id: "mobile", name: "Mobile Apps" },
            { id: "ai", name: "AI/ML Bots" },
            { id: "cloud", name: "DevOps & Cloud" },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition duration-300 cursor-pointer ${
                filter === btn.id
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                  : "bg-white hover:bg-slate-50 border border-slate-100 text-slate-600 hover:text-slate-800"
              }`}
            >
              {btn.name}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Portfolio */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              onClick={() => setActiveProject(p)}
              className="port-card bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs bg-white text-slate-900 font-bold px-4 py-2 rounded-full inline-flex items-center gap-1">
                    Read Case Study <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </div>

              <div className="p-8">
                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                  {p.category === "web"
                    ? "Web Engineering"
                    : p.category === "mobile"
                    ? "Mobile Development"
                    : p.category === "ai"
                    ? "AI & Language Models"
                    : "Cloud Infrastructure"}
                </span>
                <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-primary transition-colors mt-2">
                  {p.title}
                </h3>
                <p className="text-slate-500 text-sm mt-3 leading-relaxed line-clamp-2">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-6">
                  {p.tools.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] bg-slate-50 border border-slate-100 font-bold text-slate-500 px-2.5 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                  {p.tools.length > 3 && (
                    <span className="text-[10px] bg-slate-50 border border-slate-100 font-bold text-slate-400 px-2.5 py-1 rounded-full">
                      +{p.tools.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Modal Popup */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" onClick={() => setActiveProject(null)} />

          {/* Modal Container */}
          <div className="relative bg-white rounded-[32px] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 shadow-2xl z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-xs text-primary font-bold uppercase tracking-wider">
              {activeProject.category === "web"
                ? "Web Application"
                : activeProject.category === "mobile"
                ? "Mobile Application"
                : activeProject.category === "ai"
                ? "Artificial Intelligence"
                : "Cloud Engineering"}
            </span>

            <h3 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 mt-2 mb-6">
              {activeProject.title}
            </h3>

            <div className="rounded-2xl overflow-hidden aspect-video mb-6">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Client</span>
                <span className="text-sm font-semibold text-slate-800">{activeProject.client}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Year</span>
                <span className="text-sm font-semibold text-slate-800">{activeProject.year}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Category</span>
                <span className="text-sm font-semibold text-slate-800 capitalize">{activeProject.category}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Impact Result:</h4>
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center gap-3">
                  <Activity className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span className="text-emerald-700 text-sm font-bold">{activeProject.metrics}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Case Background:</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeProject.caseStudy}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-2">Technologies Implemented:</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tools.map((t) => (
                    <span key={t} className="text-xs bg-slate-100 font-bold text-slate-600 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default PortfolioPage;
