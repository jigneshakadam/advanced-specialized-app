import { gql } from '@apollo/client'
export const GET_TASKS = gql`query GetTasks { tasks { id clientId title description status priority createdAt updatedAt } }`
export const CREATE_TASK = gql`mutation CreateTask($input: TaskInput!) { createTask(input: $input) { id clientId title description status priority createdAt updatedAt } }`
export const UPDATE_TASK = gql`mutation UpdateTask($id: ID!, $input: TaskUpdateInput!) { updateTask(id: $id, input: $input) { id clientId title description status priority createdAt updatedAt } }`
export const DELETE_TASK = gql`mutation DeleteTask($id: ID!) { deleteTask(id: $id) }`
