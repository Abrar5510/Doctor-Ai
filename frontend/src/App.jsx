import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import DiagnosisForm from './components/DiagnosisForm'
import ResultsDisplay from './components/ResultsDisplay'

function DiagnosePage() {
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  return (
    <main className="wrap page">
      <DiagnosisForm setResults={setResults} setLoading={setLoading} loading={loading} />
      <div aria-live="polite">
        {loading && <p className="results">Comparing symptoms with the sample conditions...</p>}
        {results && !loading && <ResultsDisplay results={results} />}
      </div>
    </main>
  )
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/diagnose" element={<DiagnosePage />} />
      </Routes>
      <footer className="site-footer">
        <p className="wrap">
          Research prototype. Not medical advice, not clinically validated, and not for diagnosing or treating anyone.
          In an emergency, contact your local emergency services.
        </p>
      </footer>
    </Router>
  )
}

export default App
