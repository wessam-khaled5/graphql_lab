const Todo = require("../models/Todo");

class TodoAPI {
  async getTodos() {
    return await Todo.find();
  }

  async getUserTodos(userId) {
    return await Todo.find({ user: userId });
  }

  async createTodo(data) {
    return await Todo.create(data);
  }
}

module.exports = TodoAPI;