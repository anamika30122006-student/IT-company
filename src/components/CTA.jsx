import { Link } from "react-router-dom";
import { Sparkles, Calendar } from "lucide-react";

function CTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-orange-950 rounded-[48px] p-12 lg:p-24 text-center text-white border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          
          <span className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Start Your Digital Journey
          </span>

          <h2 className="mt-8 text-4xl md:text-6xl font-display font-extrabold leading-tight">
            Ready to Translate <br />
            Your Vision into Code?
          </h2>

          <p className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Let's design, engineer and deploy custom software products that scale seamlessly. Our squads are ready to consult.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold transition shadow-lg shadow-primary/20 hover:scale-105 duration-300 cursor-pointer"
            >
              Get Started
            </Link>

            <Link
              to="/contact"
              className="border border-white/20 hover:border-white bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full font-bold transition flex items-center gap-2 hover:scale-105 duration-300"
            >
              <Calendar className="h-4 w-4" /> Schedule Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;