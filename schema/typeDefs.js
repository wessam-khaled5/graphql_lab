const typeDefs = `#graphql

type User {
  id: ID!
  name: String
  email: String
  todos: [Todo]
}

type Todo {
  id: ID!
  title: String
  completed: Boolean
  user: User
}

type Query {
  getUsers: [User]
  getUser(id: ID!): User
  getTodos: [Todo]
  getTodo(id: ID!): Todo
  getUserTodos(userId: ID!): [Todo]
}

type Mutation {
  register(name: String!, email: String!, password: String!): String
  login(email: String!, password: String!): String

  addUser(name: String!, email: String!, password: String!): User
  updateUser(id: ID!, name: String): User
  deleteUser(id: ID!): String

  addTodo(title: String!, userId: ID!): Todo
  updateTodo(id: ID!, title: String, completed: Boolean): Todo
  deleteTodo(id: ID!): String
}
`;

module.exports = typeDefs;