// ── TEAM FORM ─────────────────────────────────

function submitForm() {

  // TODO 5: Get the value from each input using document.getElementById('...').value.
  // Replace each empty string below with the correct line of code.
  // For members use the id "teamMembers", and for course use the id "favCourse".
  // ANSWER 5:
  let name    = document.getElementById('teamName').value;
  let members = document.getElementById('teamMembers').value;
  let course  = document.getElementById('favCourse').value;

  // Name validation — already done for you
  if (name === '') {
    document.getElementById('teamNameError').style.display = 'block';
    return;
  } else {
    document.getElementById('teamNameError').style.display = 'none';
  }

  // TODO 6: Check if members is empty. If it is, set the display of "teamMembersError" to "block" and return.
  // If members is not empty, set the display of "teamMembersError" to "none".
  // ANSWER 6:
  if (members === '') {
    document.getElementById('teamMembersError').style.display = 'block';
    return;
  } else {
    document.getElementById('teamMembersError').style.display = 'none';
  }

  // TODO 7: Check if course is empty. If it is, set the display of "favCourseError" to "block" and return.
  // If course is not empty, set the display of "favCourseError" to "none".
  // ANSWER 7:
  if (course === '') {
    document.getElementById('favCourseError').style.display = 'block';
    return;
  } else {
    document.getElementById('favCourseError').style.display = 'none';
  }

  document.getElementById('formOutput').textContent =
    'Hello, we are team ' + name + '. Our team has ' + members +
    ' members, and our favorite course is ' + course + '.';
}


// ── CALCULATOR ───────────────────────────────

// add function — already done for you
function add(a, b) {
  let answer = a + b;
  return answer;
}

// TODO 8: Write a function called subtract. It takes two parameters a and b.
// Inside, create a variable called answer, subtract b from a, and return answer.
// ANSWER 8:
function subtract(a, b) {
  let answer = a - b;
  return answer;
}


// TODO 9: Write a function called multiply. It takes two parameters a and b.
// Inside, create a variable called answer, multiply a by b, and return answer.
// ANSWER 9:
function multiply(a, b) {
  let answer = a * b;
  return answer;
}


// BONUS TODO 15 (extra point), part 2: Write a function called divide. It takes two
// parameters a and b. Inside, create a variable called answer, divide a by b, and
// return answer.
// ANSWER 15 (part 2):
function divide(a, b) {
  let answer = a / b;
  return answer;
}


function calculate(operator) {

  // TODO 10: Get the value from each calculator input using document.getElementById('...').value.
  // Use id "num1" for val1 and id "num2" for val2.
  // ANSWER 10:
  let val1 = document.getElementById('num1').value;
  let val2 = document.getElementById('num2').value;

  // num1 validation — already done for you
  if (val1 === '') {
    document.getElementById('num1Error').style.display = 'block';
    return;
  } else {
    document.getElementById('num1Error').style.display = 'none';
  }

  // TODO 11: Check if val2 is empty. If it is, set the display of "num2Error" to "block" and return.
  // If val2 is not empty, set the display of "num2Error" to "none".
  // ANSWER 11:
  if (val2 === '') {
    document.getElementById('num2Error').style.display = 'block';
    return;
  } else {
    document.getElementById('num2Error').style.display = 'none';
  }

  let a = parseFloat(val1);
  let b = parseFloat(val2);
  let result;

  if (operator === '+') {
    // TODO 12: Call add(a, b) and store the return value in result.
    // Then use document.getElementById('calcOutput').textContent to display:  result
    // ANSWER 12:
    result = add(a, b);
    document.getElementById('calcOutput').textContent = result;

  } else if (operator === '-') {
    // TODO 13: Call subtract(a, b) and store the return value in result.
    // Then display in calcOutput:  result
    // ANSWER 13:
    result = subtract(a, b);
    document.getElementById('calcOutput').textContent = result;

  } else if (operator === '*') {
    // TODO 14: Call multiply(a, b) and store the return value in result.
    // Then display in calcOutput:  result
    // ANSWER 14:
    result = multiply(a, b);
    document.getElementById('calcOutput').textContent = result;

  // BONUS TODO 15 (extra point), part 3: Add one more else if block for the operator '/'.
  // Inside it, call divide(a, b), store the return value in result, and display result
  // in calcOutput.
  // ANSWER 15 (part 3):
  } else if (operator === '/') {
    result = divide(a, b);
    document.getElementById('calcOutput').textContent = result;

  }
}


// BONUS TODO 16 (extra point), part 2: Write a function called clearAll. It takes no
// parameters. Inside, set the .value of "teamName", "teamMembers", "favCourse", "num1"
// and "num2" back to an empty string, then set the textContent of "formOutput" to
// 'Your team info will appear here...' and the textContent of "calcOutput" to
// 'Your result will appear here...'.
// ANSWER 16 (part 2):
function clearAll() {
  document.getElementById('teamName').value = '';
  document.getElementById('teamMembers').value = '';
  document.getElementById('favCourse').value = '';
  document.getElementById('num1').value = '';
  document.getElementById('num2').value = '';
  document.getElementById('formOutput').textContent = 'Your team info will appear here...';
  document.getElementById('calcOutput').textContent = 'Your result will appear here...';
}
