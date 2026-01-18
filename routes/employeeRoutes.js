const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, employeeController.getAllEmployees);
router.get('/:empno', authMiddleware, employeeController.getEmployeeById);
router.post('/', authMiddleware, roleMiddleware('admin'), employeeController.createEmployee);
router.put('/:empno', authMiddleware, roleMiddleware('admin'), employeeController.updateEmployee);
router.delete('/:empno', authMiddleware, roleMiddleware('admin'), employeeController.deleteEmployee);

module.exports = router;
