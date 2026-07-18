import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PrivacyPolicy from './Components/PrivacyPolicy/PrivacyPolicy.tsx'
import TermsAndConditions from './Components/TermsAndConditions/TermsAndConditions.tsx'
import Layout from './Components/Layout.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/privacyPolicy" element={<PrivacyPolicy />} />
          <Route path="/terms&conditions" element={<TermsAndConditions />} />
        </Route >
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
