const Spareparts = require('../models/spareparts')

exports.findAll = async () => await Spareparts.find()

exports.create = async (data) => {
  const spareparts = new Spareparts(data)
  return await spareparts.save()
}

exports.findSparepartById = async (id) => {
  return await Spareparts.findById(id);
};

exports.deleteSpareparts = async (id) => {
  return await Spareparts.findByIdAndDelete(id);
};
