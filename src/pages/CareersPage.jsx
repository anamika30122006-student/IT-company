import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Briefcase, MapPin, Clock, Calendar, CheckCircle2, ChevronRight, X, Sparkles, Upload, Check } from "lucide-react";
import gsap from "gsap";

function CareersPage() {
  const [activeJob, setActiveJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
  });

  useEffect(() => {
    // GSAP cards entry
    gsap.fromTo(
      ".job-row",
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  const perks = [
    { title: "Remote-First Work", desc: "Work from anywhere in India with monthly home-office allowances." },
    { title: "Learning Allowance", desc: "We sponsor your tech certifications, conferences, and courses up to $1,000/year." },
    { title: "Health & Wellness", desc: "Comprehensive health insurance coverages for you and your dependents." },
    { title: "Flexible Schedule", desc: "Choose your hours; we prioritize engineering results over clock ticks." },
  ];

  const jobs = [
    {
      id: 1,
      title: "Lead Frontend Engineer (React/Vite)",
      department: "Technical",
      location: "Remote (India)",
      type: "Full-Time",
      experience: "5+ years",
      desc: "Lead our frontend engineers in translating pixel-perfect designs to lightning-fast React architectures, leveraging Tailwind v4 and modern Vite bundling.",
      skills: ["React", "Vite", "Tailwind CSS", "TypeScript", "GSAP"],
    },
    {
      id: 2,
      title: "Senior AI Integration Engineer",
      department: "Technical",
      location: "Remote / Ranchi",
      type: "Full-Time",
      experience: "3+ years",
      desc: "Engineer advanced autonomous agents and context-aware chatbots leveraging Pinecone, LangChain, and state-of-the-art open-source LLMs.",
      skills: ["Python", "FastAPI", "Pinecone", "LangChain", "LLMs"],
    },
    {
      id: 3,
      title: "Cloud Infrastructure Architect",
      department: "Technical",
      location: "Remote (India)",
      type: "Full-Time",
      experience: "4+ years",
      desc: "Manage server containerization and codify AWS/GCP infrastructures using Terraform, Docker, and Kubernetes pipelines.",
      skills: ["Terraform", "AWS", "Docker", "Kubernetes", "CI/CD"],
    },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeName(e.target.files[0].name);
    }
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !resumeName) {
      alert("Please fill in required fields and upload your resume.");
      return;
    }

    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setActiveJob(null);
      setResumeName("");
      setFormData({ name: "", email: "", portfolio: "" });
    }, 4000);
  };

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-12 max-w-7xl mx-auto px-6 text-center">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
          <Briefcase className="h-3.5 w-3.5" /> Join Our Team
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-tight">
          Compile the Future <br className="hidden md:inline" />
          <span className="text-gradient-orange">With Us</span>
        </h1>
        <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
          We gather talented software craftspeople, managers, and designers. We operate with high autonomy, clear pipelines, and premium tools.
        </p>
      </section>

      {/* Perks and Culture */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.map((p, idx) => (
              <div key={idx} className="p-6 bg-[#fbfbf9]/60 rounded-3xl border border-slate-100 hover:shadow-lg transition">
                <CheckCircle2 className="h-6 w-6 text-primary mb-4" />
                <h4 className="font-display font-bold text-slate-900 text-base mb-2">{p.title}</h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions List */}
      <section className="py-24 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-3.5 py-1.5 bg-orange-100/60 border border-orange-300/40 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider">
            Job Board
          </span>
          <h2 className="mt-4 text-4xl font-display font-extrabold text-slate-900">
            Active Openings
          </h2>
        </div>

        <div className="space-y-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="job-row bg-white border border-slate-100 hover:border-primary/30 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] bg-slate-900/5 text-slate-500 border border-slate-900/10 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    {job.department}
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    {job.type}
                  </span>
                </div>
                <h3 className="text-xl font-display font-extrabold text-slate-900 group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-primary" /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-primary" /> {job.experience}</span>
                </div>
                <p className="text-slate-500 text-xs sm:text-sm max-w-2xl leading-relaxed pt-2">
                  {job.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {job.skills.map((s) => (
                    <span key={s} className="text-[10px] bg-slate-50 border border-slate-100 font-bold text-slate-500 px-2.5 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setActiveJob(job)}
                className="bg-slate-900 hover:bg-primary text-white hover:text-white px-6 py-3 rounded-full text-sm font-semibold transition flex items-center justify-center gap-1 group/btn shrink-0 cursor-pointer"
              >
                Apply Now <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Apply Modal */}
      {activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" onClick={() => setActiveJob(null)} />
          <div className="relative bg-white rounded-[32px] max-w-lg w-full p-8 shadow-2xl z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveJob(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {applied ? (
              <div className="text-center py-12 flex flex-col items-center animate-in fade-in duration-300">
                <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center mb-6">
                  <Check className="h-10 w-10" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-slate-900">Application Received!</h3>
                <p className="mt-4 text-slate-500 text-sm max-w-xs mx-auto">
                  Your resume has been successfully submitted for the <strong>{activeJob.title}</strong> role. Our engineering recruiters will contact you soon.
                </p>
              </div>
            ) : (
              <>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                  Apply for Role
                </span>
                <h3 className="font-display font-extrabold text-2xl text-slate-900 mt-2 mb-6">
                  {activeJob.title}
                </h3>

                <form onSubmit={handleApplySubmit} className="space-y-5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aman Gupta"
                      className="w-full bg-[#fbfbf9]/60 border border-slate-100 rounded-2xl px-5 py-3 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. aman@gmail.com"
                      className="w-full bg-[#fbfbf9]/60 border border-slate-100 rounded-2xl px-5 py-3 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Portfolio Link</label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleInputChange}
                      placeholder="e.g. https://github.com/my-profile"
                      className="w-full bg-[#fbfbf9]/60 border border-slate-100 rounded-2xl px-5 py-3 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Resume / CV *</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                        id="resume-upload"
                      />
                      <label
                        htmlFor="resume-upload"
                        className="w-full border border-dashed border-slate-200 hover:border-primary rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition bg-[#fbfbf9]/60 hover:bg-white text-slate-500"
                      >
                        <Upload className="h-6 w-6 text-slate-400 mb-2" />
                        <span className="text-xs font-semibold">
                          {resumeName ? resumeName : "Upload PDF or DOCX file"}
                        </span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wider uppercase transition shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default CareersPage;
