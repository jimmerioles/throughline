import { useEffect } from 'react'
import App from './App'

export function Root() {
  useEffect(() => {
    document.title = 'Throughline · The Lumen'
  }, [])

  return <App />
}
