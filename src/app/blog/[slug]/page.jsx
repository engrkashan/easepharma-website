import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '../../../components/Nav'
import Closing from '../../../components/Closing'
import JsonLd from '../../../components/JsonLd'
import { blogPosts, getBlogPostBySlug } from '../../../data/blog'
import { blogPostingJsonLd, breadcrumbJsonLd, buildMetadata } from '../../../lib/seo'

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return {}
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
  })
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <Nav />
      <main id="main">
        <article>
          <header
            className="hero-bg"
            style={{ paddingTop: 136, paddingBottom: 72, color: '#fff' }}
          >
            <div className="wrap" style={{ maxWidth: 880 }}>
              <nav aria-label="Breadcrumb" style={{ marginBottom: 24, fontSize: '13.5px', color: 'rgba(255,255,255,0.6)' }}>
                <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
                {' / '}
                <Link href="/blog" style={{ color: 'inherit', textDecoration: 'none' }}>Blog</Link>
                {' / '}
                <span style={{ color: '#fff', fontWeight: 600 }}>{post.category}</span>
              </nav>
              <span className="chip-ox" style={{ marginBottom: 18 }}>
                {post.category}
              </span>
              <h1 className="h2" style={{ color: '#fff', fontSize: 'clamp(32px, 5vw, 52px)' }}>
                {post.title}
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 18 }}>
                {post.excerpt}
              </p>
              <div
                style={{
                  marginTop: 24,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px 20px',
                  fontSize: '13.5px',
                  color: 'rgba(255,255,255,0.6)',
                }}
              >
                <span>{post.author}</span>
                <span>Published {post.publishedAt}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </header>

          <section className="section section-white">
            <div className="wrap" style={{ maxWidth: 880 }}>
              <div
                className="card-light"
                style={{
                  background: 'var(--color-ice)',
                  marginBottom: 40,
                }}
              >
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--color-ox)',
                    marginBottom: 12,
                  }}
                >
                  Key Takeaways
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {post.takeaways.map((point) => (
                    <li key={point} style={{ fontSize: '15.5px', color: 'var(--color-aub)', fontWeight: 500 }}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2
                      className="h3"
                      style={{ color: 'var(--color-aub)', marginBottom: 14 }}
                    >
                      {section.heading}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      {section.body.map((para, idx) => (
                        <p
                          key={idx}
                          style={{
                            fontSize: '17px',
                            lineHeight: 1.75,
                            color: 'var(--color-body)',
                          }}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div
                style={{
                  marginTop: 56,
                  paddingTop: 40,
                  borderTop: '1px solid var(--color-line)',
                }}
              >
                <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 20 }}>
                  Related guides
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/blog/${r.slug}`} className="card-light no-underline">
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--color-ox)', textTransform: 'uppercase', marginBottom: 8 }}>
                        {r.category}
                      </div>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 8 }}>
                        {r.title}
                      </div>
                      <div style={{ fontSize: '13.5px', color: 'var(--color-muted)' }}>
                        {r.readTime}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </article>
        <Closing />
      </main>
    </>
  )
}
