export type PendingTask = { clientId: string; title: string; priority: 'LOW' | 'MEDIUM' | 'HIGH'; createdAt: string }
const KEY = 'taskflow_pending_tasks'
export function getPendingTasks(): PendingTask[] {
  try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) as PendingTask[] : [] } catch { return [] }
}
export function savePendingTasks(tasks: PendingTask[]) { localStorage.setItem(KEY, JSON.stringify(tasks)) }
