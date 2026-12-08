import 'dotenv/config'
import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'
import mongoose from 'mongoose'
import { typeDefs } from './graphql/typeDefs.js'
import { resolvers } from './graphql/resolvers.js'

async function start() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI is missing. Create server/.env using .env.example.')
  await mongoose.connect(uri)
  await mongoose.model('Task').init()
  console.log('MongoDB connected successfully')
  const server = new ApolloServer({ typeDefs, resolvers })
  const { url } = await startStandaloneServer(server, { listen: { port: Number(process.env.PORT || 4000) } })
  console.log(`TaskFlow Pro GraphQL API ready at ${url}`)
}
start().catch(error => { console.error('Unable to start TaskFlow Pro API:', error); process.exit(1) })
