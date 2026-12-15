import React, { useState } from 'react';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { useClinic } from '../context/ClinicContext';

interface BlogPostPageProps {
  slug: string;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug }) => {
  const { blogPosts, navigate, openBookingModal } = useClinic();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-heading text-3xl font-semibold text-[var(--clinic-teal)]">
          Article Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] cursor-pointer"
        >
          Return to Journal
        </button>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareText = encodeURIComponent(post.title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted iframes
    }
  };

  return (
    <article className="bg-[var(--clinic-ivory)] min-h-screen py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--clinic-teal)] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Skin & Hair Care Journal</span>
        </button>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--clinic-sage)]">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-heading text-3xl md:text-5xl font-semibold text-[var(--clinic-teal)] leading-tight">
            {post.title}
          </h1>

          <p className="text-sm text-[var(--clinic-muted)]">By {post.author}</p>
        </header>

        <div className="aspect-[16/9] rounded-[var(--clinic-radius)] overflow-hidden border border-[var(--clinic-border)]">
          <ClinicImage
            src={post.imageUrl}
            alt={post.imageAlt || post.title}
            fallbackTitle={post.title}
          />
        </div>

        <div className="space-y-5 text-base text-[var(--clinic-ink)]/90 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>

        {/* Social Share */}
        <div className="pt-8 border-t border-[var(--clinic-border)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[var(--clinic-muted)]">
            <Share2 className="w-4 h-4 text-[var(--clinic-teal)]" />
            <span>Share this article</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-medium border border-[var(--clinic-border)] bg-white rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50"
            >
              Facebook
            </a>
            <a
              href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(
                shareUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-medium border border-[var(--clinic-border)] bg-white rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-[var(--clinic-border)] bg-white rounded-[var(--clinic-radius)] hover:bg-[var(--clinic-beige)]/50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : null}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        <div className="bg-[var(--clinic-beige)]/65 border border-[var(--clinic-border)] rounded-[var(--clinic-radius)] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-semibold text-[var(--clinic-teal)]">
              Have questions about your skin or hair routine?
            </h2>
            <p className="text-xs text-[var(--clinic-muted)]">
              Request a personalized consultation with our clinical team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="px-5 py-2.5 text-sm font-medium bg-[var(--clinic-teal)] text-white rounded-[var(--clinic-radius)] hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </article>
  );
};
