
const assessmentForm = document.getElementById("assessmentForm");
const resultsSection = document.getElementById("results");
const summary = document.getElementById("summary");
const resetButton = document.getElementById("resetButton");

const assessmentDateInput = document.getElementById("assessmentDate");

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());

assessmentDateInput.value = today.toISOString().slice(0, 10);

assessmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(assessmentForm);


const answerKey = {
    html_question: {
        subject: "HTML and CSS",
        correct: "B"
    },
    css_question: {
        subject: "HTML and CSS",
        correct: "C"
    },
    javascript_question: {
        subject: "JavaScript",
        correct: "A"
    },
    sql_question: {
        subject: "SQL and Databases",
        correct: "A"
    },
    python_question: {
        subject: "Python",
        correct: "B"
    },
    ai_question: {
        subject: "AI and Machine Learning",
        correct: "C"
    },
    genai_question: {
        subject: "Generative AI",
        correct: "A"
    }
};


    const learnerName = formData.get("learnerName");
    const assessmentDate = formData.get("assessmentDate");
    const experience = formData.get("experience");

    const skills = {
        "HTML and CSS": formData.get("html"),
        "JavaScript and TypeScript": formData.get("javascript"),
        "SQL and Databases": formData.get("sql"),
        "Python Programming": formData.get("python"),
        "Artificial Intelligence and Machine Learning": formData.get("ai"),
        "Generative AI": formData.get("genai")
    };

const subjectScores = {};

let totalCorrect = 0;
let totalQuestions = 0;

for (const [questionName, question] of Object.entries(answerKey)) {

    const selectedAnswer = formData.get(questionName);
    const subject = question.subject;

    if (!subjectScores[subject]) {
        subjectScores[subject] = {
            correct: 0,
            total: 0
        };
    }

    subjectScores[subject].total++;
    totalQuestions++;

    if (selectedAnswer === question.correct) {
        subjectScores[subject].correct++;
        totalCorrect++;
    }
}

const overallPercentage = Math.round(
    (totalCorrect / totalQuestions) * 100
);


    const projects = formData.getAll("projects");
    const goals = formData.getAll("goals");

    summary.replaceChildren();
    addSummaryHeading("Learner Information");
    addSummaryText(`Name: ${learnerName}`);
    addSummaryText(`Assessment Date: ${assessmentDate}`);
    
    addSummaryHeading("Programming Experience");
    addSummaryText(experience);

    addSummaryHeading("Technical Knowledge");

    for (const [subject, level] of Object.entries(skills)) {
        addSummaryText(`${subject}: ${level}`);
    }


addSummaryHeading("Self-Reported Technical Skills");

for (const [subject, level] of Object.entries(skills)) {
    addSummaryText(`${subject}: ${level}`);
}

addSummaryHeading("Technical Knowledge Test Results");

addSummaryText(
    `Overall Score: ${totalCorrect}/${totalQuestions} (${overallPercentage}%)`
);

for (const [subject, score] of Object.entries(subjectScores)) {

    const percentage = Math.round(
        (score.correct / score.total) * 100
    );

    addSummaryText(
        `${subject}: ${score.correct}/${score.total} (${percentage}%)`
    );
}


    addSummaryHeading("Practical Experience");
    addSummaryText(
        projects.length ? projects.join(", ") : "No projects selected"
    );

    addSummaryHeading("Learning Goals");
    addSummaryText(
        goals.length ? goals.join(", ") : "No goals selected"
    );

    assessmentForm.hidden = true;
    resultsSection.hidden = false;

    resultsSection.scrollIntoView({ behavior: "smooth" });
});

function addSummaryHeading(text) {
    const heading = document.createElement("h3");
    heading.textContent = text;
    summary.appendChild(heading);
}

function addSummaryText(text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    summary.appendChild(paragraph);
}

resetButton.addEventListener("click", function() {
    assessmentForm.reset();

    resultsSection.hidden = true;
    assessmentForm.hidden = false;

    summary.replaceChildren();

    assessmentForm.scrollIntoView({ behavior: "smooth" });
});
