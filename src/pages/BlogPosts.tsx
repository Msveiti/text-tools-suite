import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { SEO } from '../components/SEO';
import InlineCounter from '../components/InlineCounter';
import { POSTS, postBySlug } from '../content/posts';
import NotFound from './NotFound';

const SITE = 'https://verbometrics.com';

const BlogPost = () => {
  const { slug = '' } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;

  const path = `/blog/${post.slug}`;
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="max-w-4xl mx-auto py-12 md:py-20 px-6 animate-in">
      <SEO
        title={post.seoTitle}
        description={post.seoDescription}
        path={path}
        type="article"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.seoDescription,
          url: `${SITE}${path}/`,
          datePublished: post.isoDate,
          dateModified: post.isoDate,
          image: `${SITE}/og-image.png`,
          author: { '@type': 'Organization', name: 'VerboMetrics', url: `${SITE}/` },
          publisher: {
            '@type': 'Organization',
            name: 'VerboMetrics',
            logo: { '@type': 'ImageObject', url: `${SITE}/verbometrics-logo.png` },
          },
        }}
      />

      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-slate-500">
          <li>
            <Link to="/" className="flex items-center hover:text-indigo-600 transition-colors">
              <Home className="w-4 h-4 mr-1" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          <li><ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" /></li>
          <li><Link to="/blog/" className="hover:text-indigo-600 transition-colors">Blog</Link></li>
          <li><ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" /></li>
          <li className="text-slate-900 font-medium truncate max-w-[300px]" aria-current="page">{post.title}</li>
        </ol>
      </nav>

      <div className="mb-8">
        <Link
          to="/blog/"
          className="inline-flex items-center gap-2 text-slate-500 font-black text-[10px] uppercase tracking-[0.2em] hover:text-indigo-600 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back to Resources
        </Link>
      </div>

      <header className="mb-12">
        <time dateTime={post.isoDate} className="text-indigo-600 font-black text-xs uppercase tracking-[0.3em]">{post.date}</time>
        <h1 className="text-4xl md:text-6xl font-black mt-6 text-slate-900 leading-tight tracking-tight">{post.title}</h1>
      </header>

      {post.embed === 'word-counter' && <InlineCounter />}

      <div
        className="prose prose-slate prose-lg lg:prose-xl max-w-none
                   prose-headings:font-black prose-headings:tracking-tight prose-headings:text-slate-900
                   prose-p:text-slate-600 prose-p:leading-relaxed prose-p:my-6
                   prose-strong:text-slate-900 prose-strong:font-bold
                   prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                   prose-ul:my-6 prose-ol:my-6 prose-li:my-2
                   prose-table:border prose-table:border-slate-100
                   prose-code:bg-slate-100 prose-code:text-slate-800 prose-code:px-2 prose-code:py-1 prose-code:rounded-lg
                   prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:pl-6 prose-blockquote:italic"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <aside className="mt-20 pt-10 border-t border-slate-100" aria-label="More guides">
        <h2 className="text-2xl font-black text-slate-900 mb-6">More guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {more.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}/`} className="block bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-lg transition-all">
              <span className="font-black text-slate-900 leading-snug block">{p.title}</span>
              <span className="text-sm text-slate-500 mt-2 block">{p.excerpt}</span>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  );
};

export default BlogPost;
