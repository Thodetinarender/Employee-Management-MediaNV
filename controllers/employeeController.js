const EmployeeModel = require('../services/employeeService');

exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await EmployeeModel.getAllEmployees();
    res.json({
      success: true,
      data: employees
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching employees' });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const { empno } = req.params;
    const employee = await EmployeeModel.getEmployeeById(empno);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching employee' });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const { ename, salary, designation } = req.body;

    if (!ename || !salary || !designation) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const employee = await EmployeeModel.createEmployee({
      ename, salary, designation
    });

    res.json({
      success: true,
      message: 'Employee added successfully',
      data: employee
    });
  } catch (err) {
    res.status(500).json({ message: 'Error creating employee' });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { empno } = req.params;
    const { ename, salary, designation } = req.body;

    if (!ename || !salary || !designation) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const employee = await EmployeeModel.updateEmployeeById(empno, {
      ename, salary, designation
    });

    res.json({
      success: true,
      message: 'Employee updated successfully',
      data: employee
    });
  } catch (err) {
    res.status(400).json({success: false , message: err.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { empno } = req.params;
    await EmployeeModel.deleteEmployeeById(empno);

    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting employee' });
  }
};
