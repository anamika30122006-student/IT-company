import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Bot, Code, Cpu, HardDrive, ShieldAlert, HeartHandshake, CheckCircle2, ArrowRight } from "lucide-react";
import gsap from "gsap";

function ServicesPage() {
  const [projectType, setProjectType] = useState("web");
  const [complexity, setComplexity] = useState("medium");
  const [addons, setAddons] = useState({
    cicd: false,
    security: false,
    support: false,
  });
  const [estimate, setEstimate] = useState(0);

  useEffect(() => {
    // GSAP page load entrance animations
    gsap.fromTo(
      ".srv-header",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
    gsap.fromTo(
      ".srv-card",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }
    );
  }, []);

  // Calculate pricing whenever user selects options
  useEffect(() => {
    let basePrice = 0;
    if (projectType === "web") basePrice = 5000;
    else if (projectType === "mobile") basePrice = 7000;
    else if (projectType === "ai") basePrice = 4500;
    else if (projectType === "cloud") basePrice = 3500;

    let multiplier = 1.0;
    if (complexity === "simple") multiplier = 0.8;
    else if (complexity === "medium") multiplier = 1.2;
    else if (complexity === "enterprise") multiplier = 2.0;

    let extraCost = 0;
    if (addons.cicd) extraCost += 1000;
    if (addons.security) extraCost += 1800;
    if (addons.support) extraCost += 1500;

    const total = Math.round(basePrice * multiplier + extraCost);
    setEstimate(total);
  }, [projectType, complexity, addons]);

  const services = [
    {
      icon: Code,
      title: "Web App Engineering",
      desc: "Single page apps, headless commerce and full-scale SaaS platforms built using React, Vite and robust Node engines.",
      features: ["Vite & React Ecosystems", "Micro-frontends Architectures", "SEO & Performance Tuning"],
    },
    {
      icon: Bot,
      title: "AI Agents & Chatbots",
      desc: "Conversational bots powered by LLMs (GPT-4/Claude) embedded with your internal documentation database.",
      features: ["Vector Databases (Pinecone)", "Retrieval-Augmented Gen (RAG)", "Natural Language Processing"],
    },
    {
      icon: Cpu,
      title: "Mobile App Development",
      desc: "Hybrid cross-platform applications (React Native/Flutter) optimized for performance and native phone capabilities.",
      features: ["Cross-platform Android/iOS", "Off-line Syncing Capabilities", "Biometric Authentication Integrations"],
    },
    {
      icon: HardDrive,
      title: "DevOps & Cloud Systems",
      desc: "Infrastructure engineering setup on AWS/GCP, automated CI/CD deployment setups and container management.",
      features: ["Docker & Kubernetes Setup", "Terraform Infra-as-code", "Auto-scaling & Monitoring Setup"],
    },
    {
      icon: ShieldAlert,
      title: "Cyber Security Audits",
      desc: "Thorough vulnerability testing, load evaluation, and implementation of secure data transport layers.",
      features: ["Penetration Vulnerability Testing", "Data Encryption Setup", "Compliance & Threat Mitigation"],
    },
    {
      icon: HeartHandshake,
      title: "IT Consulting & Support",
      desc: "Dedicated SLA maintenance squads providing round-the-clock bug fixes and routine server upgrades.",
      features: ["24/7 Monitoring & Alert Handling", "Legacy Migration Planning", "Infrastructure Audits"],
    },
  ];

  // Suggest stack based on selection
  const getTechStackRecommendation = () => {
    switch (projectType) {
      case "web":
        return "React, Vite, Node.js, Tailwind CSS, PostgreSQL, AWS";
      case "mobile":
        return "React Native / Flutter, Firebase, Node.js, Fastify, MongoDB";
      case "ai":
        return "Python, FastAPI, OpenAI API, LangChain, Pinecone Vector DB, GCP";
      case "cloud":
        return "Docker, Kubernetes, AWS EKS, GitHub Actions, Terraform, Prometheus";
      default:
        return "React, Node.js, AWS";
    }
  };

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-36 pb-16 max-w-7xl mx-auto px-6">
        <div className="srv-header text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 bg-orange-100/60 border border-orange-300/40 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider">
            Premium Engineering
          </span>
          <h1 className="mt-6 text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-tight">
            Intelligent Tech, <span className="text-gradient-orange">Real Value.</span>
          </h1>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            We merge software design precision with deep enterprise experience to build future-proof tools.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="srv-card bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group"
            >
              <div className="h-12 w-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                <srv.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-primary transition-colors mb-3">
                {srv.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {srv.desc}
              </p>
              <div className="space-y-2 border-t border-slate-50 pt-4">
                {srv.features.map((feat, fidx) => (
                  <div key={fidx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cost Estimator Widget */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
        <div className="absolute inset-0 mesh-bg-dark opacity-35" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Context block */}
            <div>
              <span className="px-3.5 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider">
                Interactive Estimation
              </span>
              <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold">
                Plan Your Project Budget
              </h2>
              <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                Choose your parameters to build a customized engineering calculation. We formulate recommendations based on deployment scopes and industry multipliers.
              </p>

              <div className="mt-12 bg-slate-950/80 border border-slate-800 rounded-3xl p-8 max-w-md">
                <div className="text-xs uppercase font-bold tracking-wider text-slate-400">Estimated Cost</div>
                <div className="text-5xl font-display font-extrabold text-primary mt-2">
                  ${estimate.toLocaleString()}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  *Rough guide based on typical agency staffing costs.
                </p>

                <div className="border-t border-slate-800 mt-6 pt-6 space-y-2">
                  <div className="text-xs uppercase font-bold tracking-wider text-slate-400">Recommended Tech Stack</div>
                  <div className="text-sm font-semibold text-white">
                    {getTechStackRecommendation()}
                  </div>
                </div>

                <a
                  href="/contact"
                  className="mt-6 w-full text-center bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold transition flex items-center justify-center gap-2"
                >
                  Discuss Details <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Selection Form */}
            <div className="bg-slate-950 border border-slate-800 rounded-[32px] p-8 space-y-8">
              {/* Project Type selection */}
              <div>
                <h4 className="text-sm uppercase font-bold tracking-wider text-slate-400 mb-4">1. Project Category</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "web", name: "Web App" },
                    { id: "mobile", name: "Mobile App" },
                    { id: "ai", name: "AI Chatbot" },
                    { id: "cloud", name: "Cloud Setup" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setProjectType(item.id)}
                      className={`py-3 px-4 rounded-xl text-sm font-semibold border transition ${
                        projectType === item.id
                          ? "bg-primary border-primary text-white"
                          : "border-slate-800 hover:border-slate-700 bg-slate-900/50"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity Selection */}
              <div>
                <h4 className="text-sm uppercase font-bold tracking-wider text-slate-400 mb-4">2. Build Complexity</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "simple", name: "Simple MVP" },
                    { id: "medium", name: "Medium Scale" },
                    { id: "enterprise", name: "Enterprise" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setComplexity(item.id)}
                      className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                        complexity === item.id
                          ? "bg-primary border-primary text-white"
                          : "border-slate-800 hover:border-slate-700 bg-slate-900/50"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extras Selection */}
              <div>
                <h4 className="text-sm uppercase font-bold tracking-wider text-slate-400 mb-4">3. Optional Add-ons</h4>
                <div className="space-y-3">
                  {[
                    { id: "cicd", name: "Premium CI/CD Pipeline Automation (+$1,000)" },
                    { id: "security", name: "Pen-Testing & Security Hardening (+$1,800)" },
                    { id: "support", name: "Priority SLA Support Desk - 1 Year (+$1,500)" },
                  ].map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer select-none transition ${
                        addons[item.id] ? "border-primary bg-primary/5" : "border-slate-800 bg-slate-900/40 hover:border-slate-700"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={addons[item.id]}
                        onChange={(e) => setAddons({ ...addons, [item.id]: e.target.checked })}
                        className="rounded border-slate-700 text-primary focus:ring-primary h-4.5 w-4.5 bg-slate-900 accent-primary"
                      />
                      <span className="text-xs sm:text-sm font-semibold text-slate-300">{item.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ServicesPage;
