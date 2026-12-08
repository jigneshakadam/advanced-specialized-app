import { lazy, Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { CREATE_TASK, DELETE_TASK, GET_TASKS, UPDATE_TASK } from './graphql'
import { getPendingTasks, savePendingTasks, type PendingTask } from './offline'
const Insights = lazy(() => import('./Insights'))
type Task = { id: string; clientId?: string | null; title: string; description: string; status: 'TODO'|'IN_PROGRESS'|'DONE'; priority: 'LOW'|'MEDIUM'|'HIGH'; createdAt: string }
type TaskData = { tasks: Task[] }
const localTask = (task: PendingTask): Task => ({ id: task.clientId, clientId: task.clientId, title: task.title, description: '', status: 'TODO', priority: task.priority, createdAt: task.createdAt })
export default function App() {
  const [page, setPage] = useState<'Overview'|'My tasks'|'Insights'>('Overview')
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<'LOW'|'MEDIUM'|'HIGH'>('MEDIUM')
  const [pending, setPending] = useState<Task[]>(() => getPendingTasks().map(localTask))
  const syncing = useRef(false)
  const { data, loading, error, refetch } = useQuery<TaskData>(GET_TASKS, { fetchPolicy: 'cache-and-network', errorPolicy: 'all' })
  const [createTask, createState] = useMutation(CREATE_TASK)
  const [updateTask] = useMutation(UPDATE_TASK)
  const [deleteTask] = useMutation(DELETE_TASK)
  const serverTasks = data?.tasks ?? []
  const tasks = [...serverTasks, ...pending.filter(p => !serverTasks.some(s => s.clientId === p.clientId))]
  const visible = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase())), [tasks, search])
  const completed = tasks.filter(t => t.status === 'DONE').length
  const inProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length
  const completion = tasks.length ? Math.round(completed / tasks.length * 100) : 0

  async function syncPending() {
    if (!navigator.onLine || syncing.current) return
    syncing.current = true
    try {
      for (const item of getPendingTasks()) {
        try {
          await createTask({ variables: { input: { clientId: item.clientId, title: item.title, priority: item.priority } } })
          const remaining = getPendingTasks().filter(p => p.clientId !== item.clientId)
          savePendingTasks(remaining)
          setPending(remaining.map(localTask))
        } catch { break }
      }
      await refetch()
    } finally { syncing.current = false }
  }
  useEffect(() => {
    const onOnline = () => { void syncPending() }
    window.addEventListener('online', onOnline)
    if (navigator.onLine) void syncPending()
    return () => window.removeEventListener('online', onOnline)
    // Mutation and refetch functions are stable Apollo callbacks for this component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCreate(event: FormEvent) {
    event.preventDefault()
    const clean = title.trim()
    if (!clean) return
    const item: PendingTask = { clientId: crypto.randomUUID(), title: clean, priority, createdAt: new Date().toISOString() }
    setTitle('')
    if (!navigator.onLine) {
      const queue = [...getPendingTasks(), item]; savePendingTasks(queue); setPending(queue.map(localTask)); return
    }
    try { await createTask({ variables: { input: { clientId: item.clientId, title: item.title, priority: item.priority } } }); await refetch() }
    catch { const queue = [...getPendingTasks(), item]; savePendingTasks(queue); setPending(queue.map(localTask)) }
  }
  async function toggleTask(task: Task) {
    if (pending.some(p => p.id === task.id)) return
    await updateTask({ variables: { id: task.id, input: { status: task.status === 'DONE' ? 'TODO' : 'DONE' } } }); await refetch()
  }
  async function removeTask(task: Task) {
    if (pending.some(p => p.id === task.id)) { const queue = getPendingTasks().filter(p => p.clientId !== task.id); savePendingTasks(queue); setPending(queue.map(localTask)); return }
    await deleteTask({ variables: { id: task.id } }); await refetch()
  }
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark">T</div><div className="brand-name">TaskFlow<span>PRO</span></div></div><p className="nav-label">WORKSPACE</p>{(['Overview','My tasks','Insights'] as const).map(item=><button key={item} className={`nav-item ${page===item?'active':''}`} onClick={()=>setPage(item)}><span className="nav-symbol">{item==='Overview'?'◈':item==='My tasks'?'☷':'▥'}</span>{item}</button>)}<div className="sidebar-bottom"><div className="avatar">JK</div><div><strong>Workspace</strong><small>Personal plan</small></div><span className="more">•••</span></div></aside><main className="main-content"><header className="topbar"><div><span className="eyebrow">TUESDAY — YOUR WORKSPACE</span><h1>{page==='Overview'?'Good work starts here.':page}</h1></div><div className="profile-pill"><span className="online-dot"/>{navigator.onLine?'Connected':'Offline mode'}</div></header>{page==='Insights'?<Suspense fallback={<div className="panel">Loading insights…</div>}><Insights/></Suspense>:<><section className="welcome-banner"><div><p className="eyebrow light">YOUR PRODUCTIVITY, IN ONE PLACE</p><h2>Make today count.</h2><p>Keep your priorities clear and your momentum going.</p></div><div className="banner-symbol">✳</div></section><section className="stats-grid"><article className="stat-card"><div className="stat-top"><span>Total tasks</span><span className="stat-icon violet">▤</span></div><strong>{tasks.length}</strong><small>In your workspace</small></article><article className="stat-card"><div className="stat-top"><span>In progress</span><span className="stat-icon orange">◷</span></div><strong>{inProgress}</strong><small>Currently underway</small></article><article className="stat-card"><div className="stat-top"><span>Completed</span><span className="stat-icon green">✓</span></div><strong>{completed}</strong><small>Tasks finished</small></article><article className="stat-card"><div className="stat-top"><span>Completion</span><span className="stat-icon blue">↗</span></div><strong>{completion}%</strong><small>Overall progress</small></article></section><section className="panel"><div className="section-heading"><div><p className="eyebrow">STAY ON TRACK</p><h2>{page==='My tasks'?'My tasks':'Your task list'}</h2></div><input className="search-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tasks…" aria-label="Search tasks"/></div><form className="add-form" onSubmit={handleCreate}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Add a task to your list…" aria-label="New task title"/><select value={priority} onChange={e=>setPriority(e.target.value as typeof priority)} aria-label="Task priority"><option value="LOW">Low priority</option><option value="MEDIUM">Medium priority</option><option value="HIGH">High priority</option></select><button className="primary-button" disabled={createState.loading}>+ Add task</button></form>{loading&&<p className="notice">Loading tasks from your workspace…</p>}{error&&<p className="notice">Server unavailable. Cached and offline tasks remain available; reconnect to sync.</p>}<div className="task-list">{visible.map(task=><article className="task-row" key={task.id}><button className={`check-button ${task.status==='DONE'?'checked':''}`} onClick={()=>void toggleTask(task)} aria-label={`Mark ${task.title} ${task.status==='DONE'?'not done':'done'}`}>{task.status==='DONE'?'✓':''}</button><div className="task-main"><strong className={task.status==='DONE'?'task-done':''}>{task.title}</strong><small>{task.description||'No description added'}{pending.some(p=>p.id===task.id)?' · Waiting to sync':''}</small></div><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority.toLowerCase()}</span><span className={`status ${task.status.toLowerCase()}`}>{task.status.replace('_',' ').toLowerCase()}</span><button className="delete-button" onClick={()=>void removeTask(task)} aria-label={`Delete ${task.title}`}>×</button></article>)}{!loading&&visible.length===0&&<div className="empty-state"><span>✳</span><strong>No tasks found</strong><p>Add a task above or try another search.</p></div>}</div></section></>}<footer>TaskFlow Pro <span>•</span> Built to help you do meaningful work.</footer></main></div>
}
