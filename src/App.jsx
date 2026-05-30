import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { DocumentsProvider } from './context/DocumentsContext'
import { AppRoutes } from './routes'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <DocumentsProvider>
          <AppRoutes />
        </DocumentsProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
