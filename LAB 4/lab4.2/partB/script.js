document.getElementById("marksForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("studentName").value;
    var marks = parseInt(document.getElementById("studentMarks").value);
    var feedback;

    if (marks >= 80) {
        feedback = "Excellent work, " + name + "! You got Grade A.";
    } else if (marks >= 70) {
        feedback = "Very good, " + name + ". You got Grade B.";
    } else if (marks >= 60) {
        feedback = "Good job, " + name + ". You got Grade C.";
    } else if (marks >= 50) {
        feedback = "You passed, " + name + ". You got Grade D. Try to improve :) ";
    } else {
        feedback = "Sorry, " + name + ", You did not pass. Please study harder :) ";
    }

    document.getElementById("feedback").textContent = feedback;
});