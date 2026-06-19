import { useState } from "react";
import { Sparkles, Server, Terminal, Code, Layers, Cloud, ArrowRight } from "lucide-react";

function Technologies() {
  const tabs = [
    {
      id: "web",
      name: "Web Development",
      title: "Interactive Web Product Engineering",
      desc: "Compile lightning-fast web applications using Rust-based compilation tools, React rendering engines, and robust node structures.",
      tools: [
        { name: "Vite Engine", desc: "Sub-millisecond hot module replacement and bundle optimization." },
        { name: "React 19 & Next.js", desc: "Server components rendering and SEO optimization architectures." },
        { name: "Node.js & Fastify", desc: "Ultra-low latency API gateways and event routers." },
        { name: "Tailwind CSS v4", desc: "Utility-first stylesheets built for instant browser load speeds." },
      ],
    },
    {
      id: "mobile",
      name: "App Development",
      title: "Cross-Platform Mobile Engineering",
      desc: "Develop scalable mobile layouts with native integrations, leveraging single-codebase development for quick launch speeds.",
      tools: [
        { name: "React Native", desc: "Share up to 90% logic between Android and iOS configurations." },
        { name: "Flutter Framework", desc: "Pixel-perfect custom canvas rendering and UI widgets." },
        { name: "Firebase Suites", desc: "Instant offline syncing, cloud functions, and crash analytics." },
        { name: "Swift & Kotlin Modules", desc: "Native platform hooks for low-level device sensors." },
      ],
    },
    {
      id: "ai",
      name: "AI & Machine Learning",
      title: "Context-Aware Intelligent Agents",
      desc: "Structure autonomous retrieval-augmented systems that fetch information from corporate databases.",
      tools: [
        { name: "Python & FastAPI", desc: "Robust data orchestration endpoints and computational systems." },
        { name: "Pinecone DB", desc: "Miliseconds-level semantic retrieval inside vector databases." },
        { name: "LangChain Agents", desc: "Multi-agent orchestration loops and memory models." },
        { name: "Claude & GPT Integrations", desc: "State-of-the-art reasoning APIs embedded securely." },
      ],
    },
    {
      id: "cloud",
      name: "Cloud & DevOps",
      title: "Resilient Automated Deployments",
      desc: "Secure your scaling limits. Deploy automatic cloud clusters, security gates, and load balancers.",
      tools: [
        { name: "Terraform IaC", desc: "Codify infrastructure variables with audit capabilities." },
        { name: "Docker Containerization", desc: "Immutable runtime environments ensuring uniform builds." },
        { name: "Kubernetes EKS", desc: "Dynamic cluster scaling, telemetry, and automated recovery." },
        { name: "GitHub CI/CD Pipelines", desc: "Automate code compilation, regression tests, and pushes." },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState("web");
  const selected = tabs.find((t) => t.id === activeTab);

  return (
    <section className="py-24 bg-[#fbfbf9]/60 relative overflow-hidden" id="tech">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Technology Showcase
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
            Our Elite Tech <span className="text-gradient-orange">Capabilities.</span>
          </h2>

          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            We leverage state-of-the-art frameworks to build responsive, scalable, and secure digital architectures.
          </p>
        </div>

        {/* Tab selector bar */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white hover:bg-slate-50 border border-slate-100 text-slate-600"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab display card */}
        <div className="mt-16 bg-white rounded-[32px] p-8 md:p-12 border border-slate-100 shadow-xl relative overflow-hidden animate-in fade-in duration-300">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Context summary */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs text-primary font-bold uppercase tracking-wider">
                Active Category
              </span>
              <h3 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 leading-tight">
                {selected.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {selected.desc}
              </p>
              <div className="pt-4">
                <a
                  href="/services"
                  className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-primary group transition-colors duration-300"
                >
                  Configure Stack with Estimator{" "}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Tools list */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {selected.tools.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#fbfbf9]/60 border border-slate-100 hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                >
                  <h4 className="font-display font-bold text-slate-900 text-base group-hover:text-primary transition-colors">
                    {tool.name}
                  </h4>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Technologies;