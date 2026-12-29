import { Link } from 'react-router-dom'
import ConditionList from './ConditionList'

// CASE001 from demo_data/, so the example matches what the dashboard shows.
const SAMPLE_CONDITIONS = [
  { condition_name: 'Acute myocardial infarction', confidence_score: 0.92 },
  { condition_name: 'Unstable angina', confidence_score: 0.85 },
  { condition_name: 'Pulmonary embolism', confidence_score: 0.72 },
]

const STEPS = [
  ['Describe', 'Write the symptoms in plain words and add age, sex and history.'],
  ['Check for red flags', 'Listed warning signs in the description put an emergency notice above the results.'],
  ['Compare', 'PubMedBERT turns the text into a vector, and Qdrant finds the sample conditions closest to it.'],
  ['Rank', 'Conditions are listed by how closely they match, with the symptoms that matched.'],
]

const TIERS = [
  ['Over 85%', 'Automated assessment'],
  ['60 to 85%', 'Primary care physician'],
  ['40 to 60%', 'Specialist'],
  ['Under 40%', 'Several specialists together'],
]

function LandingPage() {
  return (
    <main>
      <div className="wrap hero">
        <div className="hero-text">
          <h1>Search conditions by symptom</h1>
          <p>A research prototype that compares a written description with sample medical conditions. Not for real patients.</p>
          <div className="actions">
            <Link to="/diagnose" className="button">Try Diagnosis Tool</Link>
            <Link to="/dashboard" className="button quiet">View Dashboard</Link>
          </div>
        </div>
        <figure className="panel stack">
          <figcaption className="muted">Sample case from the demo data</figcaption>
          <p>
            Man, 45. Chest pain radiating to the left arm, shortness of breath, sweating, nausea. History of
            hypertension and high cholesterol.
          </p>
          <p className="alert">Red flags: chest pain with radiation, shortness of breath</p>
          <ConditionList conditions={SAMPLE_CONDITIONS} />
        </figure>
      </div>

      <section className="section">
        <div className="wrap">
          <h2>How a search works</h2>
          <ol className="steps">
            {STEPS.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Lower confidence means more human review</h2>
          <dl className="scale">
            {TIERS.map(([range, reviewer]) => (
              <div key={range}>
                <dt>{range}</dt>
                <dd>{reviewer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What it cannot do yet</h2>
          <ul className="limits">
            <li>The seed script loads 8 sample conditions, so most illnesses are missing.</li>
            <li>Nothing here has been tested with clinicians or checked against health privacy rules.</li>
            <li>The web form has no sign-in, and the analysis API needs one. Use the API docs with a token for now.</li>
            <li>The dashboard shows sample data, not real results.</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export default LandingPage
