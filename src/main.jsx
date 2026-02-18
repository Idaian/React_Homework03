

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from '@mui/material'
import Theme from './mui/theme.js'
createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={Theme}>
      <App />
  </ThemeProvider>
)
