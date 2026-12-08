import { useQuery } from '@apollo/client'
import { GET_TASKS } from './graphql'
type Task = { id: string; status: string; priority: string }
export default function Insights() {
  const { data, loading } = useQuery<{ tasks: Task[] }>(GET_TASKS)
  const tasks = data?.tasks ?? []
  const done = tasks.filter(t => t.status === 'DONE').length
  const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0
  if (loading) return <section className="panel">Loading insights…</section>
  return <section className="panel insights"><div className="section-heading"><div><p className="eyebrow">YOUR MOMENTUM</p><h2>Productivity insights</h2></div><span className="soft-pill">Live workspace data</span></div><div className="insight-grid"><article><span>Total tasks</span><strong>{tasks.length}</strong></article><article><span>Completed</span><strong>{done}</strong></article><article><span>Completion rate</span><strong>{percent}%</strong></article></div><div className="progress-track"><div style={{ width: `${percent}%` }} /></div><p className="muted">Keep your priorities clear and make steady progress, one task at a time.</p></section>
}
