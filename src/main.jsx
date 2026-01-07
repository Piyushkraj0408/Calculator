import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Time from './date'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Time />
  </StrictMode>,
)
