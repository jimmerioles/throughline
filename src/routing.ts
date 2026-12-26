export function caseStudyHref(): string {
  return 'case-study/'
}

export function isLegacyCaseStudyHash(hash: string): boolean {
  return hash.replace(/\/+$/, '') === '#/case-study'
}
