// main.js

// 1. Import the built-in 'readline' module for handling user input
const readline = require('readline');

// 2. Configure the readline interface to read from stdin and write to stdout
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 3. Use an array to store employee data in memory
let employees = [];

/**
 * @function showMenu
 * Displays the main menu and prompts the user for a choice.
 */
function showMenu() {
  console.log('\n====== Employee Management System ======');
  console.log('1. Add Employee');
  console.log('2. List Employees');
  console.log('3. Remove Employee');
  console.log('4. Exit');
  console.log('======================================');

  rl.question('Enter your choice: ', (choice) => {
    // Use a switch statement to handle the user's menu choice
    switch (choice.trim()) {
      case '1':
        addEmployee();
        break;
      case '2':
        listEmployees();
        break;
      case '3':
        removeEmployee();
        break;
      case '4':
        exitApp();
        break;
      default:
        console.log('❌ Invalid choice. Please enter a number between 1 and 4.');
        showMenu(); // Show the menu again
        break;
    }
  });
}

/**
 * @function addEmployee
 * Prompts the user for a new employee's name and ID, then adds them to the array.
 */
function addEmployee() {
  rl.question('Enter employee name: ', (name) => {
    rl.question('Enter employee ID: ', (id) => {
      // Add the new employee as an object to the array
      employees.push({ name: name.trim(), id: id.trim() });
      console.log('✅ Employee added successfully!');
      showMenu(); // Return to the main menu
    });
  });
}

/**
 * @function listEmployees
 * Displays all employees currently in the system.
 */
function listEmployees() {
  console.log('\n--- Employee List ---');
  if (employees.length === 0) {
    console.log('No employees found.');
  } else {
    // Loop through the array and print each employee's details
    employees.forEach((employee, index) => {
      console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
    });
  }
  showMenu(); // Return to the main menu
}

/**
 * @function removeEmployee
 * Prompts for an employee ID and removes the matching employee from the array.
 */
function removeEmployee() {
  rl.question('Enter the ID of the employee to remove: ', (id) => {
    // Find the index of the employee with the matching ID
    const index = employees.findIndex(emp => emp.id === id.trim());

    if (index !== -1) {
      // Use splice() to remove the employee from the array by index
      employees.splice(index, 1);
      console.log('🗑️ Employee removed successfully!');
    } else {
      console.log('❌ Employee with that ID was not found.');
    }
    showMenu(); // Return to the main menu
  });
}

/**
 * @function exitApp
 * Displays a goodbye message and closes the application.
 */
function exitApp() {
  console.log('👋 Exiting the application. Goodbye!');
  rl.close(); // Important: this closes the readline interface and allows the program to terminate
}

// Start the application by showing the main menu
console.log('Welcome to the Employee Management System!');
showMenu();