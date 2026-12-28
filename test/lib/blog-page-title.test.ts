import { describe, expect, it } from 'vitest'

import blogPageTitle from '@/lib/blog-page-title'

describe('blogPageTitle', () => {
  it('adds the site name when the result fits', () => {
    expect(blogPageTitle('Rövid cím')).toBe('Rövid cím | szellozoszuro.hu')
  })

  it('leaves the site name off when the result would be too long', () => {
    const title = 'Az aktív szén ereje: Több, mint egy egyszerű porszűrő!'
    expect(blogPageTitle(title)).toBe(title)
  })
})
