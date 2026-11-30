import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const domNode = document.getElementById('root')

if (domNode === null) {
  throw new Error('Élément racine #root introuvable dans le document')
}

const isSideC = new URLSearchParams(window.location.search).get('side') === 'c'

if (isSideC) {
  const { SideC } = await import('./faces/SideC')
  createRoot(domNode).render(
    <StrictMode>
      <SideC />
    </StrictMode>,
  )
} else {
  const { App } = await import('./App')
  createRoot(domNode).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
