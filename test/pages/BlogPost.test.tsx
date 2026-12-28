import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import BlogPost from '@/pages/BlogPost'

const i18nState = vi.hoisted(() => ({ language: 'hu' }))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: i18nState.language },
  }),
}))

vi.mock('@/hooks/use-image', () => ({
  default: () => ({
    imageSrc: (filename?: string) => (filename ? `/resolved/${filename}` : '/placeholder.jpg'),
  }),
}))

vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="helmet">{children}</div>
  ),
}))

vi.mock('@/components/seo/JsonLdSchema', () => ({
  default: () => null,
}))

const renderBlogPost = (slug: string) =>
  render(
    <MemoryRouter initialEntries={[`/blog/${slug}`]}>
      <Routes>
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/blog" element={<div data-testid="blog-list">Blog List</div>} />
      </Routes>
    </MemoryRouter>,
  )

describe('BlogPost', () => {
  beforeEach(() => {
    i18nState.language = 'hu'
  })

  it.each([
    ['hu', 'Az aktív szén ereje: Több, mint egy egyszerű porszűrő!', 'Technológia'],
    ['de', 'Die Kraft der Aktivkohle: Mehr als ein einfacher Staubfilter!', 'Technologie'],
  ])('shows the heading and category in %s', (language, heading, category) => {
    i18nState.language = language
    renderBlogPost('aktiv-szen-szuro-mukodes')

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(heading)
    expect(screen.getByText(category)).toBeInTheDocument()
  })

  it('redirects to blog list for unknown slug', () => {
    renderBlogPost('non-existent-post')

    expect(screen.getByTestId('blog-list')).toBeInTheDocument()
  })
})
