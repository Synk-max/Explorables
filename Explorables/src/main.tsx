import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css'
import './index.css'
import Header from './Header'
import Graph from './Graph'
import Mid from './Mid'
import End from './End'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <Mid />
    <Graph />
    <End />
  </StrictMode>,
)
