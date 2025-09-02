const userRepository = require('../repositories/userRepository')

class UserService {

    async getUsers() {
        return await userRepository.findAll()
    }

    async createUser(data) {
        await userRepository.create(data)
    }

    async deleteUser(data) {
        await userRepository.deleteUser(data)
    }

    async getUserById(id) {
        const user = await userRepository.findUserById(id);
        if (!user) {
            throw new Error("Usuario no encontrado");
        }
        return user;
    };
    async getUsersNames() {
        try {
            return await userRepository.getUsersNames()
        } catch (error) {
            console.log(error);

        }
    }

 async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new Error("Usuario no encontrado");

    if (user.password !== password) throw new Error("Contraseña incorrecta");

    // Retornar solo los datos que quieres exponer
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: user.permissions
    };
  }
}
module.exports = new UserService();