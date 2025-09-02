const userService = require('../services/userService')
class UserController {

  async getAllUsers(req, res) {
    try {
      const users = await userService.getUsers()
      res.json(users)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async createUser(req, res) {
    try {
      const user = await userService.createUser(req.body)
      res.status(201).json(user)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async getUser(req, res) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };
  async deleteUser(req, res) {
    try {
      const { id } = req.params;
      const machine = await userService.deleteUser(id);
      res.json(machine);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

  async getUsersNames(req, res) {
    try {
      const names = await userService.getUsersNames();
      res.json(names);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await userService.login(email, password);
      // Devolver los datos del usuario
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new UserController();