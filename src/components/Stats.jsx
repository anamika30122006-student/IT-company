import CountUp from "react-countup";
import { Users, Award, Smile, ClipboardCheck } from "lucide-react";

// Robust check for bundlers that import CommonJS modules as namespace objects
const CountUpComponent = typeof CountUp === "function" ? CountUp : (CountUp.default || CountUp);

function Stats() {
  const stats = [
    {
      number: 120,
      suffix: "+",
      title: "Happy Clients",
      desc: "Trusted by businesses worldwide",
      icon: Smile,
    },
    {
      number: 250,
      suffix: "+",
      title: "Projects Delivered",
      desc: "Successful projects across industries",
      icon: ClipboardCheck,
    },
    {
      number: 50,
      suffix: "+",
      title: "Team Members",
      desc: "Experts dedicated to your success",
      icon: Users,
    },
    {
      number: 98,
      suffix: "%",
      title: "Satisfaction Rate",
      desc: "Exceeding expectations every time",
      icon: Award,
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background radial accents */}
      <div className="absolute inset-0 mesh-bg-dark opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-950/80 border border-slate-800 rounded-3xl p-8 shadow-md hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 hover:translate-y-[-2px] transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="h-5 w-5" />
              </div>

              <div className="text-4xl md:text-5xl font-display font-extrabold text-white flex items-baseline gap-0.5">
                <CountUpComponent
                  end={item.number}
                  duration={2.5}
                  enableScrollSpy={true}
                  scrollSpyOnce={true}
                />
                <span className="text-primary">{item.suffix}</span>
              </div>

              <h3 className="mt-4 text-lg font-display font-bold text-slate-100">
                {item.title}
              </h3>

              <p className="mt-2 text-slate-400 text-xs sm:text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
