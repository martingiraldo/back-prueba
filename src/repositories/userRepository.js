const User = require('../models/user')

exports.findAll = async () => await User.find()

exports.create = async (data) => {
  const user = new User(data)
  return await user.save()
}

exports.findUserById = async (id) => {
  return await User.findById(id);
};

exports.deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};
exports.getUsersNames = async () => {
  try {
      // Solo trae _id, name y location
      return await User.find({}, 'name').lean();
    } catch (error) {
      throw new Error(`Error fetching user basic info: ${error}`);
    }
}

exports.findByEmail = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (err) {
    console.error('Error en findByEmail:', err);
    throw err;
  }
};

