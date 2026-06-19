import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

function About() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> About BrightTech
        </span>

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
              Building Digital Infrastructure, <br />
              Creating <span className="text-gradient-orange">Real Impact.</span>
            </h2>

            <p className="mt-6 text-slate-600 text-base md:text-lg leading-relaxed">
              We are an elite cohort of engineers, designers, and systems architects helping progressive brands build custom tech stacks that run flawlessly.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { title: "Client-Centric Philosophy", desc: "We align our engineering goals straight with your operational KPI matrices." },
                { title: "Cutting-Edge Adaptability", desc: "Implementing Vite setups, LLM agents, and serverless containers for rapid scale." },
                { title: "Zero-Downtime Guarantee", desc: "Rigorous CI/CD deployment gates and secure database migrations." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition duration-300 group">
                  <div className="h-6 w-6 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mt-1 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-primary text-white hover:text-white px-8 py-3.5 rounded-full font-bold transition shadow-lg hover:shadow-primary/30 group duration-300"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-[32px] blur-lg opacity-25 group-hover:opacity-40 transition duration-500" />
            <div className="relative bg-white p-2 rounded-[32px] border border-slate-100 shadow-xl overflow-hidden aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=600"
                alt="team"
                className="w-full h-full object-cover rounded-[24px] group-hover:scale-102 transition duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;