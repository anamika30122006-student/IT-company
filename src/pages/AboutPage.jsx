import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Shield, Sparkles, Target, Zap, ChevronRight, X } from "lucide-react";
import gsap from "gsap";

function AboutPage() {
  const [activeBio, setActiveBio] = useState(null);

  useEffect(() => {
    // GSAP page load entrance animations
    gsap.fromTo(
      ".about-title",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
    gsap.fromTo(
      ".about-text",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
    );
    gsap.fromTo(
      ".about-card",
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, stagger: 0.2, delay: 0.4, ease: "power2.out" }
    );
  }, []);

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To deliver scalable, innovative and reliable IT engineering that translates complex business visions into elegant digital realities.",
      color: "from-orange-500 to-pink-500",
    },
    {
      icon: Shield,
      title: "Our Security Promise",
      desc: "We construct software solutions following stringent modern cyber-security norms, defending your assets at every scale.",
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: Zap,
      title: "Innovation Velocity",
      desc: "By implementing bleeding-edge technological trends like AI agents and automated pipelines, we deliver projects 40% faster.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "The Genesis",
      desc: "BrightTech was founded by 3 tech visionaries in a small home office during the digital boom, completing our first 10 custom web apps.",
    },
    {
      year: "2022",
      title: "Series-A & Expansion",
      desc: "We scaled our team to 25 experts, entered the cloud infrastructure domain, and landed our first fortune-500 client consulting mandate.",
    },
    {
      year: "2024",
      title: "AI Integration Lead",
      desc: "We established an advanced AI & NLP division, deploying over 50 intelligent enterprise chatbots and automating thousands of workflows.",
    },
    {
      year: "2026",
      title: "Global Reach",
      desc: "With 120+ happy clients globally and a workforce of 50+ engineers, we are now recognized as an authority in digital product engineering.",
    },
  ];

  const team = [
    {
      name: "Aman Verma",
      role: "CEO & Co-Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Aman is a technical architect turned business executive with over 12 years of experience building scalable software and leading tech consulting firms.",
    },
    {
      name: "Sneha Sen",
      role: "VP of Engineering",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Sneha is a distributed systems specialist who previously managed infrastructure scaling at Tech Giant. She leads our dev and QA squads.",
    },
    {
      name: "Kabir Das",
      role: "Head of AI & ML",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Kabir is an LLM enthusiast, specialized in AI integration and automated workflow orchestration. He makes code think and talk.",
    },
  ];

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-20 max-w-7xl mx-auto px-6 text-center">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" /> Who We Are
        </span>
        <h1 className="about-title mt-6 text-5xl md:text-7xl font-display font-extrabold text-slate-900 leading-tight">
          We Engineer the <br className="hidden md:inline" />
          <span className="text-gradient-orange">Digital Future</span>
        </h1>
        <p className="about-text mt-6 text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          BrightTech is an elite team of designers, engineers and architects dedicated to building high-performance software that fuels business growth.
        </p>
      </section>

      {/* Core Values Section */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="about-card p-8 rounded-3xl border border-slate-100 bg-[#fbfbf9]/60 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group relative overflow-hidden"
              >
                <div className={`h-1.5 w-full absolute top-0 left-0 bg-gradient-to-r ${val.color}`} />
                <div className="h-12 w-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <val.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {val.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Timeline Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-3.5 py-1.5 bg-orange-100/60 border border-orange-300/40 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider">
            Our Journey
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-extrabold text-slate-900">
            Milestones of Innovation
          </h2>
        </div>

        <div className="relative border-l border-slate-200 ml-4 md:ml-32 py-4 space-y-12">
          {milestones.map((mile, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              {/* Year label floating on the left for larger screens */}
              <div className="hidden md:block absolute right-full mr-12 top-0 text-right">
                <span className="text-3xl font-display font-extrabold text-slate-900 block group-hover:text-primary transition-colors duration-300">
                  {mile.year}
                </span>
                <span className="text-xs uppercase font-bold text-slate-400">Establishment</span>
              </div>

              {/* Node dot on timeline */}
              <div className="absolute left-[-6px] top-1.5 h-3.5 w-3.5 rounded-full bg-white border-2 border-primary group-hover:bg-primary group-hover:scale-125 transition-all duration-300" />

              <div className="glassmorphism p-6 rounded-3xl max-w-3xl shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <span className="md:hidden text-lg font-display font-extrabold text-primary block mb-1">
                  {mile.year}
                </span>
                <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  {mile.title} <ChevronRight className="h-4 w-4 text-slate-300" />
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {mile.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Bios Grid */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg-dark opacity-40" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="px-3.5 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider">
              The Minds
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-display font-extrabold">
              Meet Our Visionaries
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm">
              We gather the best software engineers, managers, and AI specialists to build premium applications.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                onClick={() => setActiveBio(member)}
                className="bg-slate-950/80 border border-slate-800 rounded-3xl p-6 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-square mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs bg-primary text-white font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1">
                      Read Bio <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-slate-400 text-sm mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio Modal Popup */}
      {activeBio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" onClick={() => setActiveBio(null)} />
          <div className="relative bg-white rounded-[32px] max-w-lg w-full p-8 shadow-2xl z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveBio(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={activeBio.image}
                alt={activeBio.name}
                className="h-16 w-16 rounded-full object-cover border-2 border-primary"
              />
              <div>
                <h3 className="font-display font-bold text-2xl text-slate-900">{activeBio.name}</h3>
                <p className="text-slate-500 text-sm font-semibold">{activeBio.role}</p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              {activeBio.bio}
            </p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default AboutPage;
