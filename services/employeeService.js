const Employee = require('../models/employeeModel');

// Create a new employee    
const createEmployee = async (employeeData) => {
    const employee = new Employee(employeeData);
    return await employee.save();
} 
// Get all employees
const getAllEmployees = async () => {
    return await Employee.find();
}
// Get employee by ID
const getEmployeeById = async (id) => {
    return await Employee.findById(id);
}
// Update employee by ID
const updateEmployeeById = async (id, updateData) => {
    return await Employee.findByIdAndUpdate(id, updateData, { new: true , runValidators: true});
}   
// Delete employee by ID
const deleteEmployeeById = async (id) => {
    return await Employee.findByIdAndDelete(id);
}   
module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployeeById,
    deleteEmployeeById
}
