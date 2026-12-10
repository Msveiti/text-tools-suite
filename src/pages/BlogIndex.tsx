import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { BookOpen, MousePointer2, FileText, Search, Zap } from 'lucide-react';
import { POSTS, type Post } from '../content/posts';

const ICONS: Record<Post['icon'], ReactNode> = {
  search: <Search className="w-6 h-6 text-indigo-600" />,
  zap: <Zap className="w-6 h-6 text-rose-600" />,
  file: <FileText className="w-6 h-6 text-amber-600" />,
  pointer: <MousePointer2 className="w-6 h-6 text-emerald-600" />,
  book: <BookOpen className="w-6 h-6 text-indigo-600" />,
};

const BlogIndex = () => (
  <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 animate-in">
    <SEO
      title="Writing Guides: Grammar, Word Counts & Style"
      description="Free guides on grammar, verbs, word count requirements, character limits and clear writing, with free tools to check your own text."
      path="/blog"
    />
    <div className="mb-16 text-center">
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Writing Guides</h1>
      <p className="text-slate-500 mt-4 text-lg">Practical guides on grammar, word counts and clear writing.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {POSTS.map((post) => (
        <Link key={post.slug} to={`/blog/${post.slug}/`} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group">
          <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {ICONS[post.icon]}
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{post.date}</span>
          <h2 className="text-2xl font-black text-slate-900 mt-2 mb-4 leading-tight group-hover:text-indigo-600 transition-colors">
            {post.title}
          </h2>
          <p className="text-slate-500 font-medium leading-relaxed">{post.excerpt}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default BlogIndex;
