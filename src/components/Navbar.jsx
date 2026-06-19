import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Careers", path: "/careers" },
  ];

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl rounded-full transition-all duration-500 ${
          scrolled
            ? "glassmorphism shadow-2xl py-3 border border-white/20"
            : "bg-white/95 shadow-md py-4 border border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Logo"
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display font-bold text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">
              BrightTech
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 font-sans font-semibold text-slate-600">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-1 transition-all duration-300 hover:text-primary ${
                    isActive ? "text-primary font-bold" : ""
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-primary text-white hover:text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 group"
            >
              Let's Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-800"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6 animate-in spin-in-12 duration-200" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
        />

        {/* Content Container */}
        <div
          className={`absolute top-0 right-0 w-[280px] sm:w-[320px] h-full bg-white shadow-2xl p-8 flex flex-col justify-between transition-transform duration-500 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mt-16 flex flex-col gap-6">
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
              Navigation
            </div>
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={({ isActive }) =>
                  `text-2xl font-display font-bold text-slate-800 hover:text-primary transition-colors flex items-center justify-between ${
                    isActive ? "text-primary" : ""
                  } ${mobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"} transition-all duration-300`
                }
              >
                {link.name}
                <ArrowUpRight className="h-5 w-5 opacity-40" />
              </NavLink>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold transition shadow-lg shadow-primary/20"
            >
              Get a Quote
            </Link>
            <div className="text-center text-xs text-slate-400">
              © 2026 BrightTech IT Solutions
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
