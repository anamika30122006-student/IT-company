import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Send, Plus, Minus, CheckCircle, HelpCircle } from "lucide-react";
import gsap from "gsap";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "web",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    // GSAP load animation
    gsap.fromTo(
      ".contact-info-block",
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    );
    gsap.fromTo(
      ".contact-form-block",
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    );
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) newErrors.message = "Please include a message";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setSubmitting(true);
    // Simulate API delay / EmailJS sending
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "web",
        message: "",
      });
      setTimeout(() => setSuccess(false), 6000);
    }, 2000);
  };

  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "A standard MVP web or mobile application typically requires 4-8 weeks. Complex enterprise integrations or multi-agent AI systems can take 10-16 weeks depending on requirements.",
    },
    {
      question: "Do you offer post-launch maintenance?",
      answer: "Yes, we support our clients with dedicated monthly SLA packages that cover server monitoring, vulnerability checks, minor updates, and support desk assistance.",
    },
    {
      question: "Can you help migrate our legacy databases to the cloud?",
      answer: "Absolutely. We specialize in zero-downtime database migration. We containerize application endpoints and script the migration pipelines to transition data securely to AWS or Google Cloud.",
    },
  ];

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-12 max-w-7xl mx-auto px-6 text-center">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
          <HelpCircle className="h-3.5 w-3.5" /> Let's Connect
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-tight">
          Partner on Your <span className="text-gradient-orange">Journey</span>
        </h1>
        <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
          Have an idea, custom software requirement, or need AI consulting? Fill out the form or drop by our locations.
        </p>
      </section>

      {/* Content Form and Info Grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Details & FAQ Column */}
          <div className="contact-info-block lg:col-span-5 space-y-12">
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
              <h3 className="font-display font-bold text-2xl text-slate-900">BrightTech HQ</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Connect with our core team. We host architectural planning sessions both virtually and at our Ranchi offices.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-50 text-slate-700 text-sm font-semibold">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Email Us</span>
                    <span>info@brighttech.com</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Call Us</span>
                    <span>+91 98765 43210</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Office Address</span>
                    <span>Ranchi, Jharkhand, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion FAQ Widget */}
            <div className="space-y-4">
              <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-6">Frequently Asked Questions</h3>
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 hover:text-primary transition-colors cursor-pointer select-none"
                  >
                    <span className="text-sm md:text-base">{faq.question}</span>
                    {activeFaq === idx ? (
                      <Minus className="h-4 w-4 text-primary shrink-0" />
                    ) : (
                      <Plus className="h-4 w-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      activeFaq === idx ? "max-h-40 opacity-100 border-t border-slate-50 p-5" : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Block Column */}
          <div className="contact-form-block lg:col-span-7">
            <div className="bg-white border border-slate-100 rounded-[32px] p-8 md:p-10 shadow-sm relative overflow-hidden">
              {success && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
                  <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center mb-6 animate-bounce">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h3 className="font-display font-extrabold text-3xl text-slate-900">Message Transmitted!</h3>
                  <p className="mt-4 text-slate-500 text-sm max-w-sm">
                    Thank you for reaching out. A systems consultant from BrightTech will review your scope sheet and reply within 12 business hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-8 bg-slate-900 hover:bg-primary text-white font-bold py-3 px-6 rounded-full text-sm transition"
                  >
                    Send another message
                  </button>
                </div>
              )}

              <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-2">Configure Project Scope</h3>
              <p className="text-slate-500 text-xs sm:text-sm mb-8 leading-relaxed">
                Provide details about your operations. Let's build a clean, high-performance technology solution.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className={`w-full bg-[#fbfbf9]/60 border rounded-2xl px-5 py-3.5 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold transition ${
                        errors.name ? "border-red-400 focus:border-red-400" : "border-slate-100 focus:border-primary"
                      }`}
                    />
                    {errors.name && <span className="text-xs text-red-400 mt-1 font-bold block">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@company.com"
                      className={`w-full bg-[#fbfbf9]/60 border rounded-2xl px-5 py-3.5 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold transition ${
                        errors.email ? "border-red-400 focus:border-red-400" : "border-slate-100 focus:border-primary"
                      }`}
                    />
                    {errors.email && <span className="text-xs text-red-400 mt-1 font-bold block">{errors.email}</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Company field */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Company / Entity</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-[#fbfbf9]/60 border border-slate-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold focus:border-primary transition"
                    />
                  </div>

                  {/* Service type select */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Service Needed</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-[#fbfbf9]/60 border border-slate-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold focus:border-primary transition cursor-pointer"
                    >
                      <option value="web">Web Application</option>
                      <option value="mobile">Mobile Application</option>
                      <option value="ai">AI Chatbot Agent</option>
                      <option value="cloud">Cloud Infra & DevOps</option>
                      <option value="audit">Cyber Security Audit</option>
                    </select>
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Project Brief *</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your goals, desired timeline, or active tech pain points..."
                    className={`w-full bg-[#fbfbf9]/60 border rounded-2xl px-5 py-3.5 focus:outline-none focus:bg-white text-slate-800 text-sm font-semibold transition ${
                      errors.message ? "border-red-400 focus:border-red-400" : "border-slate-100 focus:border-primary"
                    }`}
                  />
                  {errors.message && <span className="text-xs text-red-400 mt-1 font-bold block">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-hover disabled:bg-primary/50 text-white font-bold text-sm tracking-wider uppercase transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Transmitting details...
                    </>
                  ) : (
                    <>
                      Transmit Brief <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactPage;
