import ConditionList from './ConditionList'

function Bullets({ title, items }) {
  if (!items?.length) return null
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  )
}

function ResultsDisplay({ results }) {
  if (results.error) {
    return (
      <div className="results notice" role="alert">
        <h2>No result</h2>
        <p>{results.message}</p>
      </div>
    )
  }

  const { primary_diagnosis: primary, differential_diagnoses: ranked = [], rare_diseases_considered: rare = [] } = results

  return (
    <div className="results panel">
      <h2>Results</h2>

      {results.requires_emergency_care && (
        <p className="notice alert" role="alert">
          The description contains emergency warning signs. If this is real, contact emergency services now.
        </p>
      )}
      <Bullets title="Red flags" items={results.red_flags_detected} />

      {primary && (
        <section>
          <h3>Closest match: {primary.condition_name}</h3>
          <p>
            Confidence {(primary.confidence_score * 100).toFixed(0)}%. Urgency: {primary.urgency_level}.
            {primary.icd_codes?.length > 0 && ` ICD: ${primary.icd_codes.join(', ')}.`}
          </p>
        </section>
      )}

      {results.overall_confidence !== undefined && (
        <section>
          <h3>Overall confidence: {(results.overall_confidence * 100).toFixed(0)}%</h3>
          {results.review_tier && <p>Review tier: {results.review_tier.replace(/_/g, ' ')}</p>}
        </section>
      )}

      {results.reasoning_summary && (
        <section>
          <h3>Reasoning</h3>
          <p>{results.reasoning_summary}</p>
        </section>
      )}

      {ranked.length > 0 && (
        <section>
          <h3>All matches</h3>
          <ConditionList conditions={ranked} />
        </section>
      )}

      <Bullets title="Tests to consider" items={results.recommended_tests} />
      <Bullets title="Specialists to consider" items={results.recommended_specialists} />

      {rare.length > 0 && (
        <section>
          <h3>Rare diseases considered</h3>
          <ConditionList conditions={rare} />
        </section>
      )}
    </div>
  )
}

export default ResultsDisplay
