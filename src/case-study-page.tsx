import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/instrument-sans'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './index.css'
import { CaseStudy } from './case-study/CaseStudy'

function CaseStudyPage() {
  useEffect(() => {
    document.title = 'Throughline case study · Canvas speed. HTML manners.'
    document.getElementById('case-study-main')?.focus({ preventScroll: true })
  }, [])

  return <CaseStudy />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CaseStudyPage />
  </StrictMode>,
)
