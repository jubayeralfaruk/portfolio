import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RootLayouts from './RootLayouts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootLayouts></RootLayouts>  
  </StrictMode>,
)
