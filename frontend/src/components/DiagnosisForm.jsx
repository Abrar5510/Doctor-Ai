import { useState } from 'react'
import apiClient from '../services/api'

const PROVIDERS = {
  openai: { name: 'OpenAI', label: 'OpenAI', header: 'X-OpenAI-Key', url: 'https://platform.openai.com/api-keys' },
  openrouter: { name: 'OpenRouter', label: 'OpenRouter (multiple models)', header: 'X-OpenRouter-Key', url: 'https://openrouter.ai/keys' },
}

function errorMessage(error) {
  const status = error.response?.status
  if (status === 401 || status === 403) {
    return 'The analysis API needs a login token, and this form has no sign-in yet. Use the API docs at /docs with a token.'
  }
  const detail = error.response?.data?.detail
  if (typeof detail === 'string') return detail
  // FastAPI sends a list of objects for invalid input.
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join('. ')
  return 'The server could not be reached. Check that the backend is running, then try again.'
}

function DiagnosisForm({ setResults, setLoading, loading }) {
  const [formData, setFormData] = useState({ symptoms: '', age: '', gender: '', medicalHistory: '' })
  const [useAiDiagnosis, setUseAiDiagnosis] = useState(false)
  const [apiProvider, setApiProvider] = useState('openai')
  const [apiKey, setApiKey] = useState('')
  const provider = PROVIDERS[apiProvider]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResults(null)

    const patientCase = {
      case_id: `case_${crypto.randomUUID()}`,
      age: Number(formData.age),
      sex: formData.gender,
      chief_complaint: formData.symptoms.split('\n')[0].substring(0, 100),
      symptoms: [{ description: formData.symptoms }],
      medical_history: formData.medicalHistory.split(',').map((h) => h.trim()).filter(Boolean),
    }
    const headers = useAiDiagnosis && apiKey ? { [provider.header]: apiKey } : {}

    try {
      const response = await apiClient.post('/api/v1/analyze', patientCase, { headers })
      setResults(response.data)
    } catch (error) {
      setResults({ error: true, message: errorMessage(error) })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleProviderChange = (e) => {
    setApiProvider(e.target.value)
    setApiKey('') // a key only works with the provider it came from
  }

  return (
    <>
      <h1>Diagnosis Tool</h1>
      <p className="muted">Use made-up cases only. Do not enter details of a real person.</p>

      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="symptoms">Symptoms</label>
          <small id="symptoms-help">Describe them in your own words. The first line is used as the main complaint.</small>
          <textarea id="symptoms" name="symptoms" rows="5" required aria-describedby="symptoms-help"
            value={formData.symptoms} onChange={handleChange} />
        </div>

        <div className="pair">
          <div className="field">
            <label htmlFor="age">Age</label>
            <input type="number" id="age" name="age" min="0" max="150" required value={formData.age} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender" required value={formData.gender} onChange={handleChange}>
              <option value="">Select...</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="unknown">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="medicalHistory">Medical History</label>
          <small id="history-help">Optional. Separate items with commas.</small>
          <textarea id="medicalHistory" name="medicalHistory" rows="3" aria-describedby="history-help"
            value={formData.medicalHistory} onChange={handleChange} />
        </div>

        <label className="check">
          <input type="checkbox" checked={useAiDiagnosis} onChange={(e) => setUseAiDiagnosis(e.target.checked)} />
          Also use an AI model, with my own key
        </label>

        {useAiDiagnosis && (
          <div className="pair">
            <div className="field">
              <label htmlFor="apiProvider">AI Provider</label>
              <select id="apiProvider" name="apiProvider" value={apiProvider} onChange={handleProviderChange}>
                {Object.entries(PROVIDERS).map(([id, p]) => <option key={id} value={id}>{p.label}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="apiKey">{provider.name} API Key</label>
              <input type="password" id="apiKey" autoComplete="off" aria-describedby="key-help"
                value={apiKey} onChange={(e) => setApiKey(e.target.value)} />
              <small id="key-help">
                Sent to this app&apos;s server with the case. <a href={provider.url} target="_blank" rel="noopener noreferrer">Get a key</a>
              </small>
            </div>
          </div>
        )}

        <button type="submit" className="button" disabled={loading}>Get Diagnosis</button>
      </form>
    </>
  )
}

export default DiagnosisForm
