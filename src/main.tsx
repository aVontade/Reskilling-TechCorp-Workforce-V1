import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WorkforceReskillingPlatform from '../reskilling-mvp-demo'

const rootEl = document.getElementById('root')!
createRoot(rootEl).render(
  <React.StrictMode>
    <WorkforceReskillingPlatform />
  </React.StrictMode>
)
