import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, Sparkles } from "lucide-react";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden pt-24 pb-12 border-t border-slate-900">
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-display font-bold text-2xl tracking-tight">
                BrightTech
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm">
              We engineer cutting-edge digital products and scale robust technology solutions for modern enterprises worldwide.
            </p>
            <div className="flex gap-4">
              {[
                { name: "facebook", svg: <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" /></svg>, href: "https://facebook.com" },
                { name: "twitter", svg: <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, href: "https://twitter.com" },
                { name: "linkedin", svg: <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>, href: "https://linkedin.com" },
                { name: "github", svg: <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>, href: "https://github.com" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-115 text-slate-300 hover:text-white"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Useful links */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg tracking-wider text-slate-200 uppercase">
              Company
            </h3>
            <ul className="space-y-3.5 text-slate-400 font-medium">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Careers", path: "/careers" },
                { name: "Blog Insights", path: "/blog" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services list */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg tracking-wider text-slate-200 uppercase">
              Services
            </h3>
            <ul className="space-y-3.5 text-slate-400 font-medium">
              {[
                "Web App Development",
                "Mobile App Development",
                "AI Chatbots & Agents",
                "Cloud Systems & CI/CD",
                "Custom Enterprise Softwares",
                "Cyber Security Audits",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block transform"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact info */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-lg tracking-wider text-slate-200 uppercase">
              Newsletter
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Subscribe to get tech insights and company updates directly to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-4">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-full px-5 py-3 pr-14 text-white placeholder-slate-500 focus:outline-none focus:border-primary text-sm transition-colors duration-300"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 h-10 w-10 rounded-full bg-primary hover:bg-primary-hover flex items-center justify-center transition-colors text-white cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 animate-fade-in">
                Thank you for subscribing! Keep an eye on your inbox.
              </p>
            )}

            <div className="pt-2 space-y-3 text-slate-400 text-sm font-medium">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>info@brighttech.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Jharkhand, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-900 mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <div>
            © {new Date().getFullYear()} BrightTech IT Solutions. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;