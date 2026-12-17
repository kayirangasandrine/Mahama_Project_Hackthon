// ── TEAM FORM ─────────────────────────────────

function submitForm() {

  // TODO 5: Get the value from each input using document.getElementById('...').value.
  // Replace each empty string below with the correct line of code.
  // For members use the id "teamMembers", and for course use the id "favCourse".
  // let name    = document.getElementById('teamName').value;   // example
  let name    = '';
  let members = '';
  let course  = '';

  // Name validation — already done for you
  if (name === '') {
    document.getElementById('teamNameError').style.display = 'block';
    return;
  } else {
    document.getElementById('teamNameError').style.display = 'none';
  }

  // TODO 6: Check if members is empty. If it is, set the display of "teamMembersError" to "block" and return.
  // If members is not empty, set the display of "teamMembersError" to "none".
  // Copy the name validation above and replace name with members and teamNameError with teamMembersError.
  


  // TODO 7: Check if course is empty. If it is, set the display of "favCourseError" to "block" and return.
  // If course is not empty, set the display of "favCourseError" to "none".
  // Copy the same pattern again and replace the variable and id with course and favCourseError.
  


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
// Use the add function above as your guide.
function subtract(a, b) {
  
}


// TODO 9: Write a function called multiply. It takes two parameters a and b.
// Inside, create a variable called answer, multiply a by b, and return answer.
// Use the subtract function you just wrote as your guide.
function multiply(a, b) {
  
}


// BONUS TODO 15 (extra point), part 2: Write a function called divide. It takes two
// parameters a and b. Inside, create a variable called answer, divide a by b, and
// return answer. Use the multiply function above as your guide.



function calculate(operator) {

  // TODO 10: Get the value from each calculator input using document.getElementById('...').value.
  // Replace the empty strings below. Use id "num1" for val1 and id "num2" for val2.
  let val1 = '';
  let val2 = '';

  // num1 validation — already done for you
  if (val1 === '') {
    document.getElementById('num1Error').style.display = 'block';
    return;
  } else {
    document.getElementById('num1Error').style.display = 'none';
  }

  // TODO 11: Check if val2 is empty. If it is, set the display of "num2Error" to "block" and return.
  // If val2 is not empty, set the display of "num2Error" to "none".
  // Copy the num1 validation above and replace val1 with val2 and num1Error with num2Error.
  


  let a = parseFloat(val1);
  let b = parseFloat(val2);
  let result;

  if (operator === '+') {
    // TODO 12: Call add(a, b) and store the return value in result.
    // Then use document.getElementById('calcOutput').textContent to display:  result
    // result = add(a, b);
    // document.getElementById('calcOutput').textContent = + result; DONE
    result = add(a, b);
    document.getElementById('calcOutput').textContent = result;

  } else if (operator === '-') {
    // TODO 13: Call subtract(a, b) and store the return value in result.
    // Then display in calcOutput:  result
    


  } else if (operator === '*') {
    // TODO 14: Call multiply(a, b) and store the return value in result.
    // Then display in calcOutput:  result
    


  }

  // BONUS TODO 15 (extra point), part 3: Add one more else if block for the operator '/'.
  // Inside it, call divide(a, b), store the return value in result, and display result
  // in calcOutput. Use the '*' block above as your guide.


}


// BONUS TODO 16 (extra point), part 2: Write a function called clearAll. It takes no
// parameters. Inside, set the .value of "teamName", "teamMembers", "favCourse", "num1"
// and "num2" back to an empty string, then set the textContent of "formOutput" to
// 'Your team info will appear here...' and the textContent of "calcOutput" to
// 'Your result will appear here...'.
