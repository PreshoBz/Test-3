"use strict";
/*  
     CMPS2151 - Test#3:Adv.JavaScript
      
      StudentID: 2009118831
      Student Name: Eric Price	  
      Date:   26/11/2025   

     Filename: test3.js
*/

/*-------------------------------------------------Section 1: Account Login Form-------------------------------*/

//TODO: Section 1: Q2 - Get reference to signup form
let signupForm = document.getElementById("signup");

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let pwd = document.getElementById("pwd").value;
  let feedback = document.getElementById("feedback");

  let regex1 = /[A-Z]/;
  let regex2 = /[0-9]/;
  let regex3 = /[!/$#%]/;

  if (pwd.length < 8) {
    feedback.textContent = "Password must be at least 8 characters";
  } else if (!regex1.test(pwd)) {
    feedback.textContent = "Password must contain an uppercase letter";
  } else if (!regex2.test(pwd)) {
    feedback.textContent = "Password must contain a number";
  } else if (!regex3.text(pwd)) {
    feedback.textContent = "Password must one of: ! / $ # %";
  } else {
    feedback.textContent = "";
    signupForm.onsubmit();
  }
});

//TODO: Section 1: Q2 to 5 (Hint: test() is a method of RegExp object)
//end of anoymous function(e)
//End signupForm eventListener

/*-------------------------------------------------Section 2: Fees Wasted Form--------------------------------*/

//TODO: Section 2.Q1
let feeItems = document.getElementsByClassName("feeItem");

//TODO: Section 2.Q1a
for (let i = 0; i < feeItems.length; i++) {
  feeItems[i].addEventListener("click", calcTotal);
}

// //TODO: Section 2.Question 2 : Function to add values of selected check boxes and display total
function calcTotal() {
  //TODO: Section 2.Q2a
  let feesTotal = 0;
  //TODO: Section 2.Q2b
  for (let i = 0; i < feeItems.length; i++) {
    if (feeItems[i].checked) {
      feesTotal += Number(feeItems[i].value);
    }
  }
  //TODO: Section 2.Q2c
  document.getElementById("TotalFees").textContent = formatCurrency(feesTotal);
} //end of calcTotal( ) function

// Function to display a numeric value as a text string in the format $##.##
function formatCurrency(value) {
  return "$" + value.toFixed(2);
}

/*-------------------------------------------------Section 3: Withdraw Reason-------------------------------*/

//TODO: Section 3.Q2 - Get references to HTML elements
let studentName = document.getElementById("studentName");
let addButton = document.getElementById("addButton");
let searchButton = document.getElementById("searchButton");
let removeButton = document.getElementById("removeButton");
let topButton = document.getElementById("topButton");
let statusMsg = document.getElementById("status");
let stuList = document.getElementById("studentList");

let students = [];

// TODO: Section 3.Q3 - Function to generate the list based on the contents of the students array
function generateStudentList() {
  stuList.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    let li = document.createElement("li");
    li.textContent = students[i];
    stuList.appendChild(li);
  }
}

// ADD button
addButton.onclick = function () {
  let name = studentName.value.trim();

  if (name === "") {
    statusMsg.textContent = "Enter a student name.";
  } else {
    students.push(name);
    generateStudentList();
    statusMsg.textContent = name + " added.";
    studentName.value = "";
  }
};

// SEARCH button
searchButton.onclick = function () {
  let name = studentName.value.trim();
  let pos = students.indexOf(name);

  if (pos === -1) {
    statusMsg.textContent = name + " not found.";
  } else {
    statusMsg.textContent = name + " found at position " + (pos + 1);
  }
};

// REMOVE button
removeButton.onclick = function () {
  let name = studentName.value.trim();
  let pos = students.indexOf(name);

  if (pos === -1) {
    statusMsg.textContent = name + " not in list.";
  } else {
    students.splice(pos, 1);
    generateStudentList();
    statusMsg.textContent = name + " removed.";
  }
};

// REMOVE TOP button
topButton.onclick = function () {
  if (students.length === 0) {
    statusMsg.textContent = "List is empty.";
  } else {
    let removed = students.shift();
    generateStudentList();
    statusMsg.textContent = removed + " removed from top.";
  }
};

/*-------------------------------------------------Section 4: Bonus Alert-------------------------------*/
function showResult() {
  alert("Improved version executed.");
} //end showResult( ) function
