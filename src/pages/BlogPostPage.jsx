import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { blogData } from "./BlogPage";
import { ArrowLeft, Calendar, User, Clock, Copy, Check } from "lucide-react";

function BlogPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const post = blogData.find((b) => b.id === parseInt(id));

  useEffect(() => {
    if (!post) {
      navigate("/blog");
    }
  }, [post, navigate]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((window.scrollY / docHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!post) return null;

  // Find related posts (excluding current post)
  const relatedPosts = blogData.filter((b) => b.id !== post.id).slice(0, 2);

  // Simple parser to convert our basic mock markdown headers to styled elements
  const renderParagraphs = (text) => {
    return text.split("\n\n").map((para, idx) => {
      if (para.startsWith("###")) {
        return (
          <h3 key={idx} className="text-2xl font-display font-bold text-slate-900 mt-8 mb-4">
            {para.replace("###", "").trim()}
          </h3>
        );
      }
      if (para.startsWith("1.") || para.startsWith("2.") || para.startsWith("3.")) {
        // List rendering
        const lines = para.split("\n");
        return (
          <ul key={idx} className="list-decimal pl-6 my-4 space-y-2 text-slate-600 text-sm md:text-base leading-relaxed">
            {lines.map((l, lidx) => (
              <li key={lidx}>
                {l.replace(/^\d+\.\s+\*\*(.*?)\*\*:/, (match, p1) => {
                  return `**${p1}**:`;
                }).replace(/^\d+\.\s+/, "").trim()}
              </li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} className="text-slate-600 text-sm md:text-base leading-relaxed mb-6 font-sans">
          {para}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen mesh-bg font-sans">
      {/* Scroll Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1.5 bg-primary z-50 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />

      <article className="pt-36 pb-24 max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to blog list
        </Link>

        {/* Categories Tag */}
        <span className="bg-orange-100 border border-orange-200 text-orange-600 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
          {post.category}
        </span>

        {/* Title */}
        <h1 className="font-display font-extrabold text-4xl md:text-5xl text-slate-900 mt-4 leading-tight">
          {post.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 mt-6 pb-6 border-b border-slate-100 text-slate-400 text-xs sm:text-sm font-medium">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-primary" /> {post.date}
          </span>
          <span className="flex items-center gap-1">
            <User className="h-4 w-4 text-primary" /> By {post.author}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-primary" /> {post.readTime}
          </span>
        </div>

        {/* Featured Image */}
        <div className="rounded-[32px] overflow-hidden aspect-video my-10 shadow-lg">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content & Sharing Layout */}
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Share Widget Floating Left on Large screen */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 h-fit flex lg:flex-col gap-3 justify-center lg:justify-start">
            <span className="hidden lg:block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
              Share
            </span>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white hover:bg-primary border border-slate-100 rounded-full hover:text-white transition-colors duration-300 text-slate-400"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" /></svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white hover:bg-primary border border-slate-100 rounded-full hover:text-white transition-colors duration-300 text-slate-400"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white hover:bg-primary border border-slate-100 rounded-full hover:text-white transition-colors duration-300 text-slate-400"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
            <button
              onClick={handleCopyLink}
              className="p-3 bg-white hover:bg-primary border border-slate-100 rounded-full hover:text-white transition-colors duration-300 text-slate-400 relative"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copied && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md whitespace-nowrap">
                  Link Copied!
                </span>
              )}
            </button>
          </div>

          {/* Actual Article Body */}
          <div className="lg:col-span-10 text-slate-700 font-sans tracking-wide">
            {renderParagraphs(post.content)}

            {/* Author details box */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 mt-16 flex items-center gap-6 shadow-sm">
              <div className="h-16 w-16 rounded-full bg-orange-100 border-2 border-primary flex items-center justify-center font-display font-extrabold text-2xl text-primary shrink-0">
                {post.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-slate-900">Written by {post.author}</h4>
                <p className="text-slate-500 text-xs mt-1">Core Tech Contributor @ BrightTech IT Solutions</p>
                <p className="text-slate-400 text-xs mt-2">
                  Building scalable cloud architectures, compiling clean layouts, and engineering advanced integrations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-10">
              Related Insights
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map((rpost) => (
                <Link
                  key={rpost.id}
                  to={`/blog/${rpost.id}`}
                  className="bg-[#fbfbf9]/60 hover:bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={rpost.image}
                      alt={rpost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{rpost.category}</span>
                      <h4 className="font-display font-extrabold text-lg text-slate-900 group-hover:text-primary transition-colors leading-snug mt-1">
                        {rpost.title}
                      </h4>
                    </div>
                    <div className="text-slate-400 text-xs mt-4 flex justify-between items-center">
                      <span>{rpost.date}</span>
                      <span className="font-bold text-primary inline-flex items-center gap-0.5">
                        Read <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default BlogPostPage;
