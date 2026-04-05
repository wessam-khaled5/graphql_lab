const User = require("../models/User");

class UserAPI {
  async getUsers() {
    return await User.find();
  }

  async getUserById(id) {
    return await User.findById(id);
  }

  async createUser(data) {
    return await User.create(data);
  }
}

module.exports = UserAPI;