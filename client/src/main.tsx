import React from 'react'
import ReactDOM from 'react-dom/client'
import { ApolloClient, ApolloProvider, InMemoryCache, HttpLink } from '@apollo/client'
import App from './App'
import './styles.css'

const client = new ApolloClient({ link: new HttpLink({ uri: import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/' }), cache: new InMemoryCache(), connectToDevTools: true })
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><ApolloProvider client={client}><App /></ApolloProvider></React.StrictMode>)
