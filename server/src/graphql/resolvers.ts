import { GraphQLError } from 'graphql'
import { TaskModel } from '../models/Task.js'

const formatTask = (task: any) => ({
  id: task._id.toString(), clientId: task.clientId ?? null,
  title: task.title, description: task.description ?? '', status: task.status,
  priority: task.priority, createdAt: task.createdAt.toISOString(), updatedAt: task.updatedAt.toISOString()
})

export const resolvers = {
  Query: {
    hello: () => 'Welcome to TaskFlow Pro GraphQL API!',
    health: () => 'TaskFlow Pro API is running successfully!',
    tasks: async () => (await TaskModel.find().sort({ createdAt: -1 })).map(formatTask)
  },
  Mutation: {
    createTask: async (_: unknown, { input }: { input: { clientId?: string; title: string; description?: string; priority?: string } }) => {
      const cleanTitle = input.title?.trim()
      if (!cleanTitle) throw new GraphQLError('Task title is required')
      if (input.clientId) {
        const existing = await TaskModel.findOne({ clientId: input.clientId })
        if (existing) return formatTask(existing)
      }
      try {
        const task = await TaskModel.create({ ...input, title: cleanTitle })
        return formatTask(task)
      } catch (error: any) {
        // A concurrent retry can race the first lookup; recover using the unique clientId index.
        if (error?.code === 11000 && input.clientId) {
          const existing = await TaskModel.findOne({ clientId: input.clientId })
          if (existing) return formatTask(existing)
        }
        throw error
      }
    },
    updateTask: async (_: unknown, { id, input }: { id: string; input: Record<string, unknown> }) => {
      const task = await TaskModel.findByIdAndUpdate(id, input, { new: true, runValidators: true })
      if (!task) throw new GraphQLError('Task not found')
      return formatTask(task)
    },
    deleteTask: async (_: unknown, { id }: { id: string }) => {
      const result = await TaskModel.findByIdAndDelete(id)
      return Boolean(result)
    }
  }
}
