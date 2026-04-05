const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

const typeDefs = require("./schema/typeDefs");
const resolvers = require("./schema/resolvers");
const UserAPI = require("./datasources/userDS");
const TodoAPI = require("./datasources/todoDS");
const jwt = require("jsonwebtoken");

const connectDB = require("./config/db");

const startServer = async () => {

  connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async ({ req }) => {
    const token = req?.headers?.authorization || "";

    let user = null;

    if (token) {
      try {
        user = jwt.verify(token, "MYSECRET");
      } catch (err) {}
    }

    return {
      user,
      dataSources: {
        userAPI: new UserAPI(),
        todoAPI: new TodoAPI(),
      },
    };
  },
});

  console.log(`Server ready at ${url}`);
};

startServer();