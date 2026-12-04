'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

const PAGE_SIZE = 18

export default function BlogIndexClient({ posts }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  )
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      const catOk = active === 'All' || p.category === active
      if (!catOk) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        (p.city && p.city.toLowerCase().includes(q))
      )
    })
  }, [active, posts, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const selectCategory = (cat) => {
    setActive(cat)
    setPage(1)
  }

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" style={{ marginBottom: 28 }}>
        <div
          role="tablist"
          aria-label="Blog categories"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
        >
          {categories.map((cat) => {
            const isSelected = active === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCategory(cat)}
                className={isSelected ? 'btn btn-primary' : 'btn btn-ghost'}
                style={{
                  padding: '10px 18px',
                  fontSize: '13.5px',
                  background: isSelected ? 'var(--color-ox)' : '#fff',
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div style={{ minWidth: 260, maxWidth: 360, width: '100%' }}>
          <label htmlFor="blog-search" className="sr-only">
            Search guides by topic or city
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Search by topic or city (e.g. Lahore, FBR, FEFO)..."
            style={{
              width: '100%',
              minHeight: 44,
              padding: '10px 16px',
              borderRadius: 9999,
              border: '1px solid var(--color-line)',
              background: '#fff',
              fontSize: '14px',
              color: 'var(--color-aub)',
            }}
          />
        </div>
      </div>

      <div style={{ fontSize: '13.5px', color: 'var(--color-muted)', marginBottom: 20 }}>
        Showing {visible.length} of {filtered.length} guides (Page {currentPage} of {totalPages})
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card-light flex flex-col justify-between no-underline"
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--color-ox)',
                  }}
                >
                  {post.category}
                </span>
                <span style={{ fontSize: '12.5px', color: 'var(--color-muted)' }}>
                  {post.readTime}
                </span>
              </div>
              <h2
                style={{
                  fontSize: '19px',
                  fontWeight: 700,
                  color: 'var(--color-aub)',
                  lineHeight: 1.32,
                  marginBottom: 10,
                }}
              >
                {post.title}
              </h2>
              <p
                style={{
                  fontSize: '14.5px',
                  color: 'var(--color-muted)',
                  lineHeight: 1.65,
                }}
              >
                {post.excerpt}
              </p>
            </div>
            <div
              style={{
                marginTop: 22,
                paddingTop: 14,
                borderTop: '1px solid var(--color-line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '13px',
                color: 'var(--color-muted)',
              }}
            >
              <span>{post.publishedAt}</span>
              <span style={{ fontWeight: 700, color: 'var(--color-ox)' }}>
                Read guide →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div
          style={{
            marginTop: 44,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="btn btn-ghost"
            style={{ background: '#fff', opacity: currentPage <= 1 ? 0.5 : 1 }}
          >
            Previous
          </button>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-aub)', padding: '0 8px' }}>
            Page {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="btn btn-ghost"
            style={{ background: '#fff', opacity: currentPage >= totalPages ? 0.5 : 1 }}
          >
            Next
          </button>
        </div>
      )}
    </>
  )
}
