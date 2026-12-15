import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';

export const BlogPage: React.FC = () => {
  const { blogPosts, navigate } = useClinic();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const publishedPosts = useMemo(
    () => blogPosts.filter((p) => p.status === 'published'),
    [blogPosts]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedPosts.map((p) => p.category)));
    return ['All', ...unique];
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    return publishedPosts.filter((post) => {
      const catMatch =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [publishedPosts, selectedCategory, searchTerm]);

  return (
    <div className="bg-[var(--clinic-ivory)] min-h-screen">
      <section className="border-b border-[var(--clinic-border)] py-14 md:py-20 bg-[var(--clinic-beige)]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium text-[var(--clinic-sage)]">
              Patient Education Journal
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--clinic-teal)]">
              Skin & Hair Care Guides
            </h1>
            <p className="text-base text-[var(--clinic-muted)] leading-relaxed">
              Thoughtful educational articles on barrier health, hair shedding awareness, sun protection, and aesthetic consultation readiness.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[var(--clinic-teal)] text-white'
                      : 'text-[var(--clinic-ink)]/75 hover:text-[var(--clinic-teal)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[var(--clinic-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Search blog articles"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] text-[var(--clinic-ink)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-10 text-center space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)]">
                No Articles Found
              </h2>
              <p className="text-sm text-[var(--clinic-muted)]">
                Try another category or clear your search filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchTerm('');
                }}
                className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden border-b border-[var(--clinic-border)]">
                      <ClinicImage
                        src={post.imageUrl}
                        alt={post.imageAlt || post.title}
                        fallbackTitle={post.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 md:p-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--clinic-sage)]">
                        <span>{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="font-heading text-2xl font-semibold text-[var(--clinic-teal)] leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--clinic-muted)] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 md:px-8 pb-6 pt-3 border-t border-[var(--clinic-border)]/70 flex items-center justify-between">
                    <span className="text-xs text-[var(--clinic-muted)]">
                      {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/blog/${post.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--clinic-teal)] hover:text-[var(--clinic-gold)] transition-colors cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
