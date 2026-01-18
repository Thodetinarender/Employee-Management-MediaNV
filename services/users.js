const Users = require('../models/users');

// Create a new user
const createUser = async (userData) => {
    const user = new Users(userData);
    return await user.save();
}

//Get Email
const findByEmail = async (email) => {
    return await Users.findOne({ email });
}   

// Get user by ID
const findById = async (id) => {
    return await Users.findById(id);
}

module.exports = {
    createUser,
    findByEmail,
    findById
}