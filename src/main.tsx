import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Home } from './page/home/Home.tsx'
import { Privacy } from './page/privacy/Privacy.tsx'
import './main.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/cofre/home" element={<Home />} />
        <Route path="/cofre/privacy" element={<Privacy />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
