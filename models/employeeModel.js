const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    ename: {
      type: String,
      required: true
    },
    salary: {
      type: Number,
      required: true,
      min: [10000, 'Salary must be at least 10,000']
    },
    designation: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Employee', employeeSchema);
