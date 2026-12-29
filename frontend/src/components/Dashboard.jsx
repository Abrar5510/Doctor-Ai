import { useState, useEffect } from 'react'
import apiClient from '../services/api'

const TABS = { overview: 'Overview', cases: 'Recent Cases', analytics: 'Analytics', performance: 'Performance' }
const TIERS = { tier1: 'Tier 1, over 85%', tier2: 'Tier 2, 60 to 85%', tier3: 'Tier 3, 40 to 60%', tier4: 'Tier 4, under 40%' }
const GENDERS = { M: 'Male', F: 'Female' }
const percent = (value, digits = 1) => `${(value * 100).toFixed(digits)}%`

function Figures({ items }) {
  return (
    <dl className="figures">
      {items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

function Bars({ title, items }) {
  const largest = Math.max(1, ...items.map((item) => item.count))
  return (
    <section>
      <h2>{title}</h2>
      <ul className="bars">
        {items.map(({ label, count, note }) => (
          <li key={label}>
            <span>{label}</span>
            <span className="bar"><i style={{ width: `${(count / largest) * 60}%` }} />{count}{note && <span className="muted">{note}</span>}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Table({ headings, rows }) {
  return (
    <div className="table-scroll" tabIndex="0" role="region" aria-label="Table, scrolls sideways">
      <table>
        <thead><tr>{headings.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={headings[i]} className={i === 0 ? 'nowrap' : undefined}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function Panel({ tab, data }) {
  const { overview, metrics, cases, conditions, demographics } = data

  if (tab === 'cases') {
    return (
      <Table
        headings={['Case', 'Age and sex', 'Main complaint', 'Symptoms', 'Tier', 'Status', 'Date']}
        rows={cases.map((c) => [c.case_id, `${c.patient_age} ${c.patient_sex}`, c.chief_complaint, c.symptoms, c.review_tier, c.status, new Date(c.created_at).toLocaleDateString()])}
      />
    )
  }

  if (tab === 'analytics') {
    return (
      <div className="columns">
        <Bars title="Conditions, with average confidence" items={conditions.slice(0, 10).map((c) => ({ label: c.name, count: c.count, note: percent(c.avg_confidence, 0) }))} />
        <div className="stack">
          <Bars title="Age" items={demographics.age_distribution.map((g) => ({ label: g.group, count: g.count }))} />
          <Bars title="Gender" items={demographics.gender_distribution.map((g) => ({ label: GENDERS[g.gender] ?? 'Other', count: g.count }))} />
        </div>
      </div>
    )
  }

  if (tab === 'performance') {
    const stats = metrics.aggregated_stats
    return (
      <>
        <Figures items={[
          ['Average response time', `${stats.average_response_time_ms.toFixed(0)} ms`],
          ['Cache hit rate', percent(stats.average_cache_hit_rate)],
          ['Uptime', `${stats.average_uptime_percentage.toFixed(2)}%`],
          [`Cases in ${metrics.period_days} days`, stats.total_cases_analyzed],
        ]} />
        <Table
          headings={['Date', 'Cases', 'Confidence', 'Response time', 'Cache hits', 'Red flags', 'Uptime']}
          rows={metrics.metrics_data.map((m) => [m.metric_date, m.total_cases_analyzed, percent(m.avg_confidence_score), `${m.avg_response_time_ms} ms`, percent(m.cache_hit_rate), m.red_flags_detected, `${m.uptime_percentage}%`])}
        />
      </>
    )
  }

  return (
    <>
      <Figures items={[
        ['Cases', overview.total_cases],
        ['Average confidence', percent(overview.average_confidence)],
        ['Diagnoses with red flags', overview.red_flags_detected],
        ['Diagnoses', overview.total_diagnoses],
      ]} />
      <div className="columns">
        <Bars title="Cases by review tier" items={Object.entries(TIERS).map(([id, label]) => ({ label, count: overview.tier_distribution[id] ?? 0 }))} />
        <Bars title="Most common conditions" items={overview.top_conditions.map((c) => ({ label: c.name, count: c.count }))} />
      </div>
    </>
  )
}

async function loadDashboard() {
  const get = (path) => apiClient.get(`/api/v1/dashboard/${path}`).then((response) => response.data)
  const [overview, metrics, cases, conditions, demographics] = await Promise.all([
    get('overview'), get('metrics?days=14'), get('cases?limit=10'), get('analytics/conditions'), get('analytics/demographics'),
  ])
  return { overview, metrics, cases: cases.cases, conditions: conditions.conditions, demographics }
}

function Dashboard() {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [tab, setTab] = useState('overview')

  const load = () => {
    setFailed(false)
    loadDashboard().then(setData).catch(() => setFailed(true))
  }
  useEffect(load, [])

  return (
    <main className="wrap page">
      <h1>Dashboard</h1>
      <p className="muted">Sample data from the demo files. None of these are real patients or real measurements.</p>

      {failed && (
        <div className="results notice stack" role="alert">
          <p>The dashboard could not load. Check that the backend is running.</p>
          <button type="button" className="button" onClick={load}>Try again</button>
        </div>
      )}
      {!data && !failed && <p className="results" role="status">Loading the sample data...</p>}

      {data && (
        <>
          <div className="tabs" role="tablist" aria-label="Dashboard views">
            {Object.entries(TABS).map(([id, label]) => (
              <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="dashboard-panel" onClick={() => setTab(id)}>{label}</button>
            ))}
          </div>
          <div role="tabpanel" id="dashboard-panel" aria-labelledby={`tab-${tab}`}>
            <Panel tab={tab} data={data} />
          </div>
        </>
      )}
    </main>
  )
}

export default Dashboard
