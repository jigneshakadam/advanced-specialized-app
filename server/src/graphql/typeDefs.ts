export const typeDefs = `#graphql
  enum TaskStatus { TODO IN_PROGRESS DONE }
  enum TaskPriority { LOW MEDIUM HIGH }
  type Task {
    id: ID!
    clientId: String
    title: String!
    description: String!
    status: TaskStatus!
    priority: TaskPriority!
    createdAt: String!
    updatedAt: String!
  }
  input TaskInput {
    clientId: String
    title: String!
    description: String
    priority: TaskPriority
  }
  input TaskUpdateInput {
    title: String
    description: String
    status: TaskStatus
    priority: TaskPriority
  }
  type Query {
    hello: String!
    health: String!
    tasks: [Task!]!
  }
  type Mutation {
    createTask(input: TaskInput!): Task!
    updateTask(id: ID!, input: TaskUpdateInput!): Task!
    deleteTask(id: ID!): Boolean!
  }
`
