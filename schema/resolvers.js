const User = require("../models/User");
const Todo = require("../models/Todo");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "MYSECRET";

const resolvers = {
  Query: {
  
    getUsers: async (_, __, { user, dataSources }) => {
      if (!user) throw new Error("Unauthorized");
      return await dataSources.userAPI.getUsers();
    },

   
    getUser: async (_, { id }, { user }) => {
      if (!user) throw new Error("Unauthorized");
      return await User.findById(id);
    },

   
    getTodos: async (_, __, { user }) => {
      if (!user) throw new Error("Unauthorized");
      return await Todo.find().populate("user");
    },

    getTodo: async (_, { id }) =>
      await Todo.findById(id).populate("user"),

   
    getUserTodos: async (_, { userId }, { dataSources }) =>
      await dataSources.todoAPI.getUserTodos(userId),
  },

  Mutation: {
   
    register: async (_, { name, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      await User.create({ name, email, password: hashed });
      return "User Registered";
    },

   
    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error("User not found");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error("Wrong password");

      const token = jwt.sign({ userId: user._id }, SECRET);
      return token;
    },

    
    addUser: async (_, { name, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      return await User.create({ name, email, password: hashed });
    },

    updateUser: async (_, { id, name }) =>
      await User.findByIdAndUpdate(id, { name }, { new: true }),

    deleteUser: async (_, { id }) => {
      await User.findByIdAndDelete(id);
      return "Deleted";
    },

    
    addTodo: async (_, { title, userId }) =>
      await Todo.create({ title, user: userId }),

    updateTodo: async (_, { id, title, completed }) =>
      await Todo.findByIdAndUpdate(
        id,
        { title, completed },
        { new: true }
      ),

    deleteTodo: async (_, { id }) => {
      await Todo.findByIdAndDelete(id);
      return "Deleted";
    },
  },

  User: {
    todos: async (parent) =>
      await Todo.find({ user: parent.id }),
  },

  Todo: {
    user: async (parent) =>
      await User.findById(parent.user),
  },
};

module.exports = resolvers;