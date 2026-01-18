require('dotenv').config();
const express = require('express');
const app = express();
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const bodyParser = require('body-parser');
const path = require('path');
const DBConnect = require('./config/database');
DBConnect();
app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Serve login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

// Serve signup page
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'signup.html'));
});

// Serve employee page
app.get('/employees', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'employees.html'));
});

// Serve admin page
app.get('/admin/employee-management', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'employees.html'));
});

// Use Auth Routes
app.use('/api/auth', authRoutes);
// Use Employee Routes
app.use('/api/employees', employeeRoutes);

// Global Error Handling Middleware
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);  
});  


