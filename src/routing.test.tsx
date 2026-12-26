import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Root } from './Root'
import { caseStudyHref, isLegacyCaseStudyHash } from './routing'

describe('case study URL', () => {
  it('links to the dedicated case study page', () => {
    render(<Root />)

    expect(
      screen.getByRole('link', { name: 'Read the case study' }),
    ).toHaveAttribute('href', 'case-study/')
    expect(caseStudyHref()).toBe('case-study/')
  })

  it('recognizes the legacy hash route for redirects', () => {
    expect(isLegacyCaseStudyHash('#/case-study')).toBe(true)
    expect(isLegacyCaseStudyHash('#/case-study/')).toBe(true)
    expect(isLegacyCaseStudyHash('#/')).toBe(false)
    expect(isLegacyCaseStudyHash('')).toBe(false)
  })
})
