const Machine = require('../models/machine')

exports.findAll = async () => await Machine.find()
exports.getMachineNames = async () => {
  try {
      return await Machine.find({}, '_id name location').lean();
    } catch (error) {
      throw new Error(`Error fetching machines basic info: ${error}`);
    }
}

exports.create = async (data) => {
  const machine = new Machine(data)
  console.log('Creando máquina:', machine)
  return await machine.save()
}

exports.findMachineById = async (id) => {
  return await Machine.findById(id);
};

exports.updateMachine = async (id, data) => {
  return await Machine.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};
