import { Link } from "react-router-dom";
import { Bot, Code, Cpu, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

function Services() {
  const featured = [
    {
      icon: Code,
      title: "Web App Engineering",
      desc: "Tailored SaaS platforms, high-traffic portals and e-commerce setups built using React and modern server endpoints.",
      tags: ["React & Vite", "Node.js", "SQL/NoSQL"],
    },
    {
      icon: Bot,
      title: "AI Chatbots & Agents",
      desc: "Intelligent vector search assistants and RAG architectures customized with your corporate documents database.",
      tags: ["OpenAI", "Pinecone DB", "Automation"],
    },
    {
      icon: Cpu,
      title: "Mobile App Development",
      desc: "Native cross-platform iOS and Android builds leveraging React Native for rapid deployment speed.",
      tags: ["React Native", "Firebase", "Offline Sync"],
    },
  ];

  return (
    <section className="py-24 bg-[#fbfbf9]/60 relative overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Engineering Competencies
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
            Intelligent Tech. <br className="md:hidden" />
            <span className="text-gradient-orange">Real Business Velocity.</span>
          </h2>

          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            We build performant digital architectures following rigorous code reviews, keeping your operations active.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {featured.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-slate-50 border border-slate-100 font-bold text-slate-400 px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to="/services"
                  className="text-sm font-bold text-primary hover:text-primary-hover inline-flex items-center gap-1 group/btn"
                >
                  Learn More <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-primary text-white hover:text-white px-8 py-3.5 rounded-full font-bold transition shadow-lg hover:shadow-primary/30 group duration-300"
          >
            Explore Interactive Estimator
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;