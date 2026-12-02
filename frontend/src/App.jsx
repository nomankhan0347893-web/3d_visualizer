import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ConceptExplainer from './pages/ConceptExplainer'
import TopNav from './components/TopNav'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-on-surface)] selection:bg-[var(--color-primary-fixed-dim)]/30">
      <TopNav />
      <div className="flex-1">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/concept/:id" element={<ConceptExplainer />} />
          </Routes>
        </ErrorBoundary>
      </div>
      <Footer />
    </div>
  )
}

export default App
