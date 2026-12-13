
    // Store the quiz start time and timer.
    let timeLeft = 600;
    let startTime = Date.now();
    let submitted = false;

    const timerDisplay = document.getElementById("timer");
    const form = document.getElementById("quizForm");
    const results = document.getElementById("results");

    // Update the countdown every second.
    const countdown = setInterval(function() {
        if (submitted) return;

        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        timerDisplay.textContent =
            minutes + ":" + String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            clearInterval(countdown);
            gradeQuiz();
        }
    }, 1000);

    // Check answers and calculate the final score.
    function gradeQuiz() {
        if (submitted) return;
        submitted = true;
        clearInterval(countdown);

        const answers = {
            q1: "hypertext markup language",
            q2: "b",
            q3: "b",
            q4: "a",
            q5: "style",
            q6: "b",
            q7: ["html", "css", "js"],
            q8: "a",
            q9: "w3c",
            q10: "a"
        };

        let score = 0;
        let review = "";

        for (let i = 1; i <= 10; i++) {
            let question = "q" + i;
            let userAnswer = "";

            if (question === "q7") {
                userAnswer = Array.from(
                    document.querySelectorAll('input[name="q7"]:checked')
                ).map(input => input.value).sort();
            } else {
                let selected = document.querySelector(
                    'input[name="' + question + '"]:checked'
                );

                let textInput = document.querySelector(
                    'input[name="' + question + '"][type="text"]'
                );

                userAnswer = selected ? selected.value :
                    (textInput ? textInput.value.trim().toLowerCase() : "");
            }

            let correct = false;

            if (question === "q7") {
                correct = JSON.stringify(userAnswer) ===
                    JSON.stringify(answers.q7.slice().sort());
            } else if (question === "q5") {
                correct = userAnswer.includes("style");
            } else if (question === "q9") {
                correct = userAnswer.includes("w3c") ||
                    userAnswer.includes("world wide web consortium");
            } else {
                correct = userAnswer === answers[question];
            }

            if (correct) score++;

            review += `
                <p class="${correct ? 'correct' : 'incorrect'}">
                    Question ${i}: ${correct ? "Correct" : "Incorrect"}
                </p>
            `;
        }

        let elapsed = Math.floor((Date.now() - startTime) / 1000);
        let elapsedMinutes = Math.floor(elapsed / 60);
        let elapsedSeconds = elapsed % 60;

        let passed = score >= 7;

        results.innerHTML = `
            <h2>${passed ? "You Passed!" : "Keep Practicing!"}</h2>
            <h3>Your Score: ${score}/10</h3>
            <p>${passed ? "Pass" : "Fail"} - Passing score: 7/10</p>
            <p>Time spent: ${elapsedMinutes} minutes and
            ${elapsedSeconds} seconds</p>
            <h3>Answer Review</h3>
            ${review}
        `;

        form.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });
    }

    // Submit the quiz.
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        gradeQuiz();
    });

    // Reset the quiz and start a new timer.
    document.getElementById("resetBtn").addEventListener("click", function() {
        setTimeout(function() {
            submitted = false;
            timeLeft = 600;
            startTime = Date.now();
            timerDisplay.textContent = "10:00";
            results.innerHTML = "";
            form.querySelectorAll("input").forEach(input => {
                input.disabled = false;
            });
        }, 0);
    });

