import heroVideo from "../assets/videos/hero-animation.mp4";
import { useEffect } from "react";
import gsap from "gsap";

function Hero() {
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-badge",
      {
        y: 10,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
      }
    )
      .fromTo(
        ".hero-title",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
        }
      )
      .fromTo(
        ".hero-text",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
        }
      )
      .fromTo(
        ".hero-btn",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
        }
      );
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-white/35"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex items-center pt-20 md:pt-28">
        <div className="max-w-3xl">
          <span className="hero-badge border border-orange-300 rounded-full px-4 py-2 text-orange-500 text-sm">
            EMPOWERING THE FUTURE OF TECHNOLOGY
          </span>

          <h1 className="hero-title mt-6 text-6xl md:text-7xl font-bold text-slate-900 leading-tight">
            Your Imagination.
            <br />
            Now Engineered into
            <br />
            <span className="text-orange-500">
              Reality
            </span>
          </h1>

          <p className="hero-text mt-6 text-lg text-slate-600 max-w-2xl">
            Turn your business vision into powerful IT solutions with ease.
            From custom software and web development to cloud services and IT
            support, we help you build, scale, and succeed.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="hero-btn bg-orange-500 hover:bg-orange-600 hover:scale-105 transition-all duration-300 text-white px-8 py-4 rounded-full font-semibold">
              Get Started
            </button>

            <button className="hero-btn border border-slate-300 bg-white/70 hover:bg-white transition-all duration-300 px-8 py-4 rounded-full font-semibold">
              Watch Video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
