import { Link } from "react-router-dom";
import { blogData } from "../pages/BlogPage";
import { Calendar, User, ArrowRight, Sparkles } from "lucide-react";

function Blogs() {
  // Show first 3 posts for the preview
  const recentPosts = blogData.slice(0, 3);

  return (
    <section className="py-24 bg-[#fbfbf9]/60 relative overflow-hidden" id="blog">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="hero-badge bg-orange-100 border border-orange-300 text-orange-600 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Engineering Blog
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight">
            Latest Technical <span className="text-gradient-orange">Insights.</span>
          </h2>

          <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
            Stay updated with optimization techniques, framework changes, and deployment architectures compiled by our engineers.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {recentPosts.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group flex flex-col h-full"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/10">
                  {blog.category}
                </span>
              </div>

              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-3 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-primary" /> {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-primary" /> {blog.author}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-tight">
                    {blog.title}
                  </h3>

                  <p className="text-slate-500 text-sm mt-3 leading-relaxed line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">{blog.readTime}</span>
                  <Link
                    to={`/blog/${blog.id}`}
                    className="text-sm font-bold text-primary hover:text-primary-hover inline-flex items-center gap-1 group/btn"
                  >
                    Read Article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-primary text-white hover:text-white px-8 py-3.5 rounded-full font-bold transition shadow-lg hover:shadow-primary/30 group duration-300"
          >
            Visit All Articles
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Blogs;