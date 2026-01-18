
const API_URL = '/api/employees';

document.addEventListener('DOMContentLoaded', () => {
  checkPageAccess();
  displayUserInfo();
  setupRoleBasedAccess();
  attachEventListeners();
  loadEmployees();
});

function displayUserInfo() {
  const user = getUser();
  if (user) {
    document.getElementById('userInfo').textContent = `👤 ${user.email} (${user.role.toUpperCase()})`;
  }
}

function setupRoleBasedAccess() {
  const isAdminUser = isAdmin();
  document.getElementById('addEmployeeBtn').style.display = isAdminUser ? 'block' : 'none';
  document.getElementById('actionsHeader').style.display = isAdminUser ? 'table-cell' : 'none';
  document.getElementById('salaryHeader').style.display = isAdminUser ? 'table-cell' : 'none';
}

function attachEventListeners() {
  document.getElementById('addForm').addEventListener('submit', handleAddEmployee);
  document.getElementById('updateForm').addEventListener('submit', handleUpdateEmployee);
}

async function handleAddEmployee(e) {
  e.preventDefault();
  const ename = document.getElementById('ename').value.trim();
  const salary = document.getElementById('salary').value.trim();
  const designation = document.getElementById('designation').value.trim();

  if (!ename || !salary || !designation) {
    showMessage('addMessage', 'Fill all fields', 'error');
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ ename, salary: parseFloat(salary), designation })
    });

    const data = await response.json();
    if (response.status === 401) {
      logout();
      return;
    }

    if (data.success) {
      showMessage('addMessage', 'Added', 'success');
      document.getElementById('addForm').reset();
      document.getElementById('addEmployeeSection').style.display = 'none';
      await loadEmployees();
    } else {
      showMessage('addMessage', 'Failed to add', 'error');
    }
  } catch (error) {
    showMessage('addMessage', 'Error', 'error');
  }
}
async function handleUpdateEmployee(e) {
  e.preventDefault();
  const empno = document.getElementById('updateEmpno').value.trim();
  const ename = document.getElementById('updateEname').value.trim();
  const salary = document.getElementById('updateSalary').value.trim();
  const designation = document.getElementById('updateDesignation').value.trim();

  if (!empno || !ename || !salary || !designation) {
    showMessage('updateMessage', 'Fill all fields', 'error');
    return;
  }
  
  const salaryValue = parseFloat(salary);

if (isNaN(salaryValue) || salaryValue <= 10000 || salaryValue > 10000000) {
  showMessage(
    'updateMessage',
    'Salary must be greater than 10,000 and less than or equal to 10,000,000',
    'error'
  );
  return;
}


  try {
    const response = await fetch(`${API_URL}/${empno}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({
        ename,
        salary: parseFloat(salary),
        designation
      })
    });

    const data = await response.json();

    if (response.status === 401) {
      logout();
      return;
    }

    if (data.success) {
      showMessage('updateMessage', data.message, 'success');
      document.getElementById('updateForm').reset();
      document.getElementById('updateEmployeeSection').style.display = 'none';
      await loadEmployees();
    } else {
      showMessage('updateMessage', data.message, 'error');
    }
  } catch (error) {
    showMessage('updateMessage', 'Error', 'error');
  }
}

async function loadEmployees() {
  if (!getAuthToken()) {
    window.location.href = '/login';
    return;
  }

  try {
    const response = await fetch(API_URL, {
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });

    if (response.status === 401) {
      logout();
      return;
    }

    const data = await response.json();

    const tbody = document.getElementById('employeesBody');
    const table = document.getElementById('employeesTable');
    const noData = document.getElementById('noData');

    document.getElementById('loadingMessage').style.display = 'none';
    document.querySelector('.table-card').style.display = 'block';
    document.getElementById('addEmployeeSection').style.display = 'none';
    document.getElementById('updateEmployeeSection').style.display = 'none';

    if (data.success && data.data.length > 0) {
      renderEmployeesTable(data.data, tbody);
      noData.style.display = 'none';
      table.style.display = 'table';
    } else {
      table.style.display = 'none';
      noData.style.display = 'block';
    }
  } catch (error) {
    document.getElementById('loadingMessage').style.display = 'none';
    showMessage('tableMessage', 'Failed to load', 'error');
  }
}

function renderEmployeesTable(employees, tbody) {
  tbody.innerHTML = '';
  employees.forEach(emp => {
    const row = document.createElement('tr');
    const isAdminUser = isAdmin();
    
    let actionButtons = '';
    if (isAdminUser) {
      actionButtons = `
        <td>
          <div class="action-buttons">
            <button class="update" onclick="editEmployee('${emp._id}', '${emp.ename.replace(/'/g, "\\'")}', ${emp.salary}, '${emp.designation.replace(/'/g, "\\'")}')">Edit</button>
            <button class="delete" onclick="deleteEmployee('${emp._id}')">Delete</button>
          </div>
        </td>
      `;
    }
    
    let salaryCell = isAdminUser ? `<td>₹${parseFloat(emp.salary).toFixed(2)}</td>` : '';
    
    row.innerHTML = `
      <td>${emp.ename}</td>
      <td>${emp.designation}</td>
      ${salaryCell}
      ${actionButtons}
    `;
    tbody.appendChild(row);
  });
}
async function deleteEmployee(empno) {
  if (!confirm('Delete this employee?')) return;

  try {
    const response = await fetch(`${API_URL}/${empno}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });

    if (response.status === 401) {
      logout();
      return;
    }

    const data = await response.json();
    if (data.success) {
      showMessage('tableMessage', 'Deleted', 'success');
      await loadEmployees();
    } else {
      showMessage('tableMessage', 'Failed to delete', 'error');
    }
  } catch (error) {
    showMessage('tableMessage', 'Error', 'error');
  }
}
function editEmployee(empno, ename, salary, designation) {
  document.getElementById('updateEmpno').value = empno;
  document.getElementById('updateEname').value = ename;
  document.getElementById('updateSalary').value = salary;
  document.getElementById('updateDesignation').value = designation;
  
  document.querySelector('.table-card').style.display = 'none';
  document.getElementById('addEmployeeSection').style.display = 'none';
  document.getElementById('updateEmployeeSection').style.display = 'block';
  document.getElementById('updateEmployeeSection').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  document.getElementById('updateForm').reset();
  document.getElementById('updateMessage').className = 'message';
  document.getElementById('updateMessage').textContent = '';
  
  document.getElementById('updateEmployeeSection').style.display = 'none';
  document.getElementById('addEmployeeSection').style.display = 'none';
  document.querySelector('.table-card').style.display = 'block';
}

function toggleAddForm() {
  const addSection = document.getElementById('addEmployeeSection');
  const tableCard = document.querySelector('.table-card');
  const updateSection = document.getElementById('updateEmployeeSection');
  
  const isVisible = addSection.style.display === 'block';
  
  if (isVisible) {
    addSection.style.display = 'none';
    updateSection.style.display = 'none';
    tableCard.style.display = 'block';
    document.getElementById('addForm').reset();
    document.getElementById('addMessage').className = 'message';
    document.getElementById('addMessage').textContent = '';
  } else {
    tableCard.style.display = 'none';
    updateSection.style.display = 'none';
    addSection.style.display = 'block';
    document.getElementById('ename').focus();
  }
}
function showMessage(elementId, message, type) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = `message ${type}`;
  setTimeout(() => {
    el.className = 'message';
  }, 5000);
}

function validateInput(ename, salary, designation) {
  return ename && salary && designation && !isNaN(salary) && parseFloat(salary) > 0;
}
