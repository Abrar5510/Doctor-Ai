const percent = (score) => `${(score * 100).toFixed(0)}%`

function ConditionList({ conditions }) {
  return (
    <ol className="conditions">
      {conditions.map((condition) => (
        <li key={condition.condition_name}>
          {condition.condition_name}
          <span>{percent(condition.confidence_score)}</span>
          {condition.matching_symptoms?.length > 0 && (
            <small>Matches: {condition.matching_symptoms.join(', ')}</small>
          )}
        </li>
      ))}
    </ol>
  )
}

export default ConditionList
