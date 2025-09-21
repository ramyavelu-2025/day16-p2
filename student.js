 function calculateResult() {
      let score = document.getElementById("score").value;
      let attendance = parseInt(document.getElementById("attendance").value);

      let output = "";

      // 1. if – Validate score is entered
      if (score === "" || score === null) {
        document.getElementById("resultBox").innerHTML = "❌ Please enter a valid score.";
        return;
      }

      score = parseInt(score);

      // 2. if...else – Pass/Fail
      if (score >= 35) {
        output += "✅ Status: Pass<br>";
      } else {
        output += "❌ Status: Fail<br>";
      }

      // 3. if...else if...else – Grade assignment
      let grade;
      if (score >= 90) {
        grade = "A";
      } else if (score >= 75) {
        grade = "B";
      } else if (score >= 50) {
        grade = "C";
      } else {
        grade = "F";
      }
      output += `📊 Grade: ${grade}<br>`;

      // 4. switch – Award type
      let award;
      switch (grade) {
        case "A": award = "🏅 Gold Medal"; break;
        case "B": award = "🥈 Silver Medal"; break;
        case "C": award = "📜 Certificate"; break;
        default: award = "🔁 Try Again";
      }
      output += `🎁 Award: ${award}<br>`;

      // 5. ternary – Scholarship eligibility
      let scholarship = (score >= 90) 
        ? "🎉 Scholarship Eligible" 
        : "❌ Not Eligible";
      output += scholarship + "<br>";

      // 6. logical operators – Best Student Award
      if (score >= 90 && attendance >= 80) {
        output += "🌟 Best Student Award<br>";
      }

      document.getElementById("resultBox").innerHTML = output;
    }