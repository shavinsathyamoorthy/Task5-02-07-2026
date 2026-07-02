function welcomeCompany() {
    console.log("Welcome to IT Company");
}
welcomeCompany();


function displayEmployee(name, department, salary) {
    console.log(`Employee Name : ${name}`);
    console.log(`Department : ${department}`);
    console.log(`Salary : ${salary}`);
}
displayEmployee("Naveen", "Developer", 30000);


function calculateBonus(salary, bonus) {
    console.log(`Total Salary : ${salary + bonus}`);
}
calculateBonus(40000, 5000);


function checkResult(marks) {
    if (marks >= 35) {
        console.log("Output : Pass");
    } else {
        console.log("Output : Fail");
    }
}
checkResult(45);


function getEmployeeName() {
    return "Naveen";
}
let empName = getEmployeeName();
console.log(empName);


function getProductPrice() {
    return 25000;
}
let basePrice = getProductPrice();
let gst = basePrice * 0.18; 
console.log(basePrice + gst);


function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }
    console.log(a);
}
demo();
/* 
1. Which variable prints?
   'a' prints successfully.
2. Which variables give an error?
   'b' and 'c' would give a Error if we tried to log them outside the if-block.
3. Why?
   'var' is global-scoped. 
   'let' and 'const' are block-scoped.
 */


function greet() {
    console.log("Good Morning");
}
greet();


let welcomeMsg = function() {
    console.log("Welcome Employee");
};
welcomeMsg();


const logTraining = () => {
    console.log("JavaScript Training");
};
logTraining();


function getCompanyName() {
    return "Company";
}
let company = getCompanyName();
console.log(`Welcome ${company}`);


function processLogin(callback) {
    console.log("Login Successful");
    callback();
}
function loadDashboard() {
    console.log("Dashboard Loaded");
}
processLogin(loadDashboard);


function receiveOrder(callback1, callback2) {
    console.log("Order Received");
    callback1(callback2);
}
function prepareFood(callback2) {
    console.log("Preparing Food");
    callback2();
}
function deliverFood() {
    console.log("Delivered");
}
receiveOrder(prepareFood, deliverFood);


function* couponSystem() {
    yield "10% Discount";
    yield "20% Discount";
    yield "30% Discount";
    return "Better Luck Next Time";
}
let couponGen = couponSystem();
console.log(couponGen.next().value);
console.log(couponGen.next().value);
console.log(couponGen.next().value);
console.log(couponGen.next().value);


function* fruitGenerator() {
    yield "Apple";
    yield "Orange";
    yield "Banana";
}
let fruits = fruitGenerator();
console.log(fruits.next().value);
console.log(fruits.next().value);
console.log(fruits.next().value);


const discount = (price) => (percentage) => {
    let finalPrice = price - (price * (percentage / 100));
    console.log(`Final Price : ${finalPrice}`);
};
discount(1000)(10);


const salary = (base) => (bonus) => (allowance) => {
    console.log(base + bonus + allowance);
};
salary(30000)(5000)(2000);


function enterUsername(username, nextStep) {
    console.log(`Username Entered: ${username}`);
    nextStep();
}
function verifyPassword(nextStep) {
    console.log("Password Verified");
    nextStep();
}
function loginSuccessful(nextStep) {
    console.log("Login Successful");
    nextStep();
}
function loadDashboardView() {
    console.log("Load Dashboard");
}
enterUsername("Naveen", () => {
    verifyPassword(() => {
        loginSuccessful(() => {
            loadDashboardView();
        });
    });
});


const welcomeEmployee = (name) => console.log(`Welcome to the System, ${name}!`);

let showDepartment = function(dept) {
    console.log(`Department: ${dept}`);
};

function checkSystemLogin(username, onSuccess) {
    console.log(`\nSystem authentication check for ${username}...`);
    console.log("Authorization verified.");
    onSuccess(loadEmployeeDashboard);
}

function loadEmployeeDashboard(finalReportingCallback) {
    console.log("Employee Dashboard loaded securely.");
    finalReportingCallback();
}

function getFinalSalary(base, bonus) {
    return base + bonus;
}

function* bonusCouponGenerator() {
    yield "Performance Bonus Coupon Applied: +₹2000";
    yield "Festival Bonus Coupon Applied: +₹3000";
}

const applyTax = (totalSalary) => (taxRate) => {
    return totalSalary - (totalSalary * taxRate);
};

function runEmployeeManagementSystem() {
    let emp = {
        name: "Arun",
        id: 104,
        baseSalary: 50000,
        bonus: 5000,
        department: "Engineering"
    };

    welcomeEmployee(emp.name);
    console.log(`Employee ID: ${emp.id}`);
    showDepartment(emp.department);

    let calculatedSalary = getFinalSalary(emp.baseSalary, emp.bonus);
    
    let couponPool = bonusCouponGenerator();
    console.log(couponPool.next().value);

    let netSalaryAfterTax = applyTax(calculatedSalary)(0.10);

    checkSystemLogin(emp.name, (nextDashboardStep) => {
        nextDashboardStep(() => {
            console.log("\n=============================");
            console.log("   FINAL EMPLOYEE REPORT     ");
            console.log("=============================");
            console.log(`Name:        ${emp.name}`);
            console.log(`Gross Pay:   ₹${calculatedSalary}`);
            console.log(`Net Pay(10% Tax): ₹${netSalaryAfterTax}`);
            console.log("=============================");
        });
    });
}

runEmployeeManagementSystem();