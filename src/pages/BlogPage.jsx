import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search, Calendar, User, ArrowRight, Sparkles } from "lucide-react";
import gsap from "gsap";

export const blogData = [
  {
    id: 1,
    title: "How AI is Transforming Modern Businesses in 2026",
    excerpt: "Explore how generative LLM agents, automated reasoning loops and vector index structures are shifting the paradigm of typical IT operations.",
    category: "AI & ML",
    date: "June 18, 2026",
    author: "Kabir Das",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=600&h=400",
    readTime: "6 min read",
    content: `Generative Artificial Intelligence is no longer just a hobbyist's sandbox or a basic marketing copywriter. In 2026, we are witnessing the deployment of highly coordinate AI agents capable of carrying out complex multi-step reasoning workflows autonomously.

### The Rise of Multi-Agent Systems
Instead of a single isolated chatbot answering standalone questions, modern corporate setups link multiple agents:
1. **Analyst Agent**: Scrapes and interprets database records.
2. **Coder Agent**: Writes custom migration scripts.
3. **QA Agent**: Reviews execution logs for exceptions before triggering live environments.

### Retrieval-Augmented Generation (RAG) at Scale
One of the key hurdles of deploying LLMs in business operations has always been hallucination. Vector databases (like Pinecone or Milvus) paired with semantic indexers retrieve exact paragraphs from company policy wikis before feeding the prompt to LLMs. This guarantees that responses are factually anchored to absolute records, dropping customer support errors to near zero.

### Preparing Your Workforce
Transitioning to AI-driven ops requires clean data pipes and unified API layers. At BrightTech, we specialize in organizing your cloud systems so that agents can securely read and write indicators, allowing you to maximize operations with 80% lower support overheads.`,
  },
  {
    id: 2,
    title: "Top Web Development Trends for 2026: The Speed Era",
    excerpt: "With Tailwind v4, Vite 8 and React 19 now mainstream, compilation times have dropped to sub-milliseconds. Discover how it affects user retention.",
    category: "Web Dev",
    date: "June 12, 2026",
    author: "Sneha Sen",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400",
    readTime: "4 min read",
    content: `The modern web moves at breakneck speeds. User attention spans have dropped, and search engines penalize load delays exceeding a fraction of a second. Fortunately, the tech stack of 2026 has evolved to support instantaneous rendering.

### Tailwind v4 CSS Engine
Tailwind CSS v4 introduces a Rust-based compiler engine built straight into the bundler pipeline. No more bulky CSS scans. With native @theme directives and automated imports, styles compile instantaneously, reducing bundle footprint to microscopic values.

### React 19 Server Components
React 19 makes React Server Components (RSC) standard, meaning database queries occur directly on the server before shipping HTML to the client. This bypasses client-side fetch waterfalls entirely, rendering pages instantly.

### Vite 8 Bundler Power
Vite 8 leverages native esbuild hooks and lightning-fast file caching, allowing hot module replacement (HMR) to process instantly on changes. Pair it with browser-level pre-fetching, and web applications feel as smooth as native desktop apps.`,
  },
  {
    id: 3,
    title: "Cloud Solutions & DevOps for Rapidly Growing Companies",
    excerpt: "Monolithic deployments struggle under scaling pressure. Learn how Kubernetes microservices and Terraform infra-as-code secure your pipeline.",
    category: "Cloud",
    date: "June 05, 2026",
    author: "Aman Verma",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600&h=400",
    readTime: "8 min read",
    content: `Every startup faces the challenge of scaling. Yesterday's single-server setup can freeze when traffic surges from a sudden launch. Implementing a resilient cloud architecture prevents downtime while optimizing hosting costs.

### Infrastructure as Code (IaC)
Manually setting up cloud instances in the console leads to configurations that are hard to replicate or audit. With Terraform, your infrastructure is documented in code files. Setting up staging or production replicas takes a single script, ensuring consistency.

### Containerization with Docker & Kubernetes
Containers package your code with its exact environment, ensuring it runs the same way on a local machine as it does in production. Kubernetes manages these containers, monitoring CPU load and spinning up extra instances dynamically to absorb user spikes.

### Continuous Integration (CI/CD)
Manual deployments are risky. Implementing automated pipelines means every code change undergoes regression testing, security scanning, and container building before launching, minimizing user-facing errors.`,
  },
];

function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    // GSAP staggered cards load
    gsap.fromTo(
      ".blog-card",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power2.out" }
    );
  }, [search, activeCategory]);

  const filteredBlogs = blogData.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                          b.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "all" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen mesh-bg font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-12 max-w-7xl mx-auto px-6 text-center">
        <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" /> Company Insights
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-display font-extrabold text-slate-900 leading-tight">
          Knowledge is <span className="text-gradient-orange">Velocity</span>
        </h1>
        <p className="mt-4 text-slate-500 text-base md:text-lg max-w-xl mx-auto">
          Stay on the cutting edge with technical articles, development guides, and architecture analyses written by our engineers.
        </p>

        {/* Search & Category Filter Section */}
        <div className="mt-12 max-w-2xl mx-auto flex flex-col md:flex-row gap-4 items-center bg-white p-2.5 rounded-3xl border border-slate-100 shadow-sm">
          <div className="relative w-full flex items-center pl-3">
            <Search className="absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-transparent placeholder-slate-400 text-slate-800 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto w-full md:w-auto shrink-0 px-2 md:px-0">
            {["all", "AI & ML", "Web Dev", "Cloud"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition duration-300 whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white"
                    : "bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-100"
                }`}
              >
                {cat === "all" ? "All Categories" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        {filteredBlogs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((post) => (
              <article
                key={post.id}
                className="blog-card bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group flex flex-col h-full"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/10">
                    {post.category}
                  </span>
                </div>

                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-3 font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-primary" /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-primary" /> {post.author}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-3 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400">{post.readTime}</span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="text-sm font-bold text-primary hover:text-primary-hover inline-flex items-center gap-1 group/btn"
                    >
                      Read Article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 max-w-xl mx-auto">
            <p className="text-slate-400 text-lg font-semibold">No articles found matching your criteria.</p>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); }}
              className="mt-4 text-primary font-bold text-sm hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default BlogPage;
