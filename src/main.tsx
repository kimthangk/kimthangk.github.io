import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.tsx'
import Portfolio from './Portfolio.tsx'
import Cv from './Cv.tsx'

const root = document.getElementById('root')!
const pages = { home: Home, portfolio: Portfolio, cv: Cv }
const Page = pages[(root.dataset.page as keyof typeof pages) ?? 'home'] ?? Home

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
