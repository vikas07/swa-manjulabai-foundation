import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { RootErrorFallback } from './components/RootErrorFallback'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorFallback>
      <App />
    </RootErrorFallback>
  </StrictMode>,
)
