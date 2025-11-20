// Select all unit input fields
const unitInputs = document.querySelectorAll('.unit');
const totalUnitsDisplay = document.getElementById('totalUnits');

// Function to calculate total units
function calculateTotalUnits() {
  let total = 0;
  unitInputs.forEach(input => {
    total += Number(input.value) || 0;
  });
  totalUnitsDisplay.textContent = total;
}
unitInputs.forEach(input => {
  input.addEventListener('input', calculateTotalUnits);
});
const gpaDisplay = document.getElementById('gpaDisplay');
const gpaButton = document.getElementById('btn');

const scoreInputs = document.querySelectorAll('.score');
const gradeDisplays = document.querySelectorAll('.gradeDisplay');
const totalScoreDisplay = document.getElementById('totalScores');

function calculateTotalscores() {
  let total = 0;

  scoreInputs.forEach((input, index) => {
    let score = Number(input.value) || 0;
    total += score;

    // Determine grade based on score
    let grade = "";
    
  if (input.value !== "") {
    if (score >= 70 && score <= 100) {
      grade = "A";
    } else if (score >= 60) {
      grade = "B";
    } else if (score >= 50) {
      grade = "C";
    } else if (score >= 45) {
      grade = "D";
    } else if (score >= 40) {
      grade = "E";
    } else if (score >= 0) {
      grade = "F";
    }
}

    // Show grade beside score
    gradeDisplays[index].textContent = grade;

    let lastValid = "";


    input.addEventListener('input', () => {
        let value= Number(input.value);

        if (input.value === "") {
            lastValid = "";
        } else if (value >= 0 && value <= 100) {
            lastValid = input.value;
        } else {
            input.value = lastValid;
        }
    })
  });

  totalScoreDisplay.textContent = total;
}

// Listen for typing in any score input
scoreInputs.forEach(input => {
  input.addEventListener('input', calculateTotalscores);
});

function calculateGPA() {
    let totalUnits = 0;
    let totalGradePoints = 0;

    scoreInputs.forEach((input, index) => {
        let score =  Number(input.value) || 0;
        let unit = Number(unitInputs[index].value) || 0;

        let gradePoint = 0;
        if (score >= 70 && score <= 100) {
            gradePoint = 5;
        } else if (score >= 60) {
            gradePoint = 4;
        } else if (score >= 50) {
            gradePoint = 3;
        } else if (score >= 45) {
            gradePoint = 2;
        } else if (score >= 40) {
            gradePoint = 1;
        } else if (score >= 0) {
            gradePoint = 0;
        }

        totalUnits += unit;
        totalGradePoints += gradePoint * unit;
    });
    let gpa = totalUnits > 0 ? (totalGradePoints / totalUnits).toFixed(2) : 0;

  // Show GPA
  gpaDisplay.textContent = gpa;
}
gpaButton.addEventListener('click', calculateGPA);

scoreInputs.forEach(input => {
  input.addEventListener('input', () => {
    calculateTotalscores();
    calculateGPA();
  });
});

unitInputs.forEach(input => {
  input.addEventListener('input', () => {
    calculateTotalUnits();
    calculateGPA();
  });
});



