document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    if (!sessionStorage.getItem('isLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const backBtn = document.getElementById('back-btn');
    const timerDisplay = document.getElementById('timer');
    const questionCountDisplay = document.getElementById('question-count');

    let currentQuestionIndex = 0;
    let questions = [];
    let userAnswers = {}; // Map of questionId -> selectedOptionIndex
    let timePerQuestion = 15;
    let timerInterval;

    // Fetch Questions
    fetch('assets/data/questions.json')
        .then(res => res.json())
        .then(data => {
            questions = data.questions;
            timePerQuestion = data.timePerQuestion || 15;

            // Restore state if returning from review
            const storedAnswers = JSON.parse(localStorage.getItem('quizAnswers')) || {};
            userAnswers = storedAnswers;

            loadQuestion(0);
        })
        .catch(err => {
            console.error(err);
            questionText.innerHTML = `
                <div style="text-align: center; color: var(--error-color);">
                    <h3 style="margin-bottom: 10px;">⚠ Error Loading Questions</h3>
                    <p style="font-size: 0.9rem; color: var(--text-color);">
                        Unable to fetch JSON data.<br>
                        Please ensure you are running this on a <strong>Local Server</strong>.
                    </p>
                    <button onclick="location.reload()" class="btn" style="margin-top: 15px;">Retry</button>
                </div>
            `;
            // Hide navigation/timer
            document.getElementById('question-count').style.display = 'none';
            document.getElementById('timer').style.display = 'none';
            document.querySelector('.options-list').style.display = 'none';
            document.getElementById('next-btn').style.display = 'none';
            document.getElementById('back-btn').style.display = 'none';
        });

    function loadQuestion(index) {
        clearInterval(timerInterval);
        currentQuestionIndex = index;
        const q = questions[index];

        // Update UI
        questionText.textContent = `${index + 1}. ${q.question}`;
        questionCountDisplay.textContent = `Question ${index + 1}/${questions.length}`;

        // Navigation Buttons
        backBtn.disabled = index === 0;
        nextBtn.textContent = index === questions.length - 1 ? "Finish" : "Next";

        // Render Options
        optionsContainer.innerHTML = '';
        q.options.forEach((opt, idx) => {
            const div = document.createElement('div');
            div.className = 'option-item';

            const label = document.createElement('label');
            label.className = 'option-label';
            // Check if previously answered
            if (userAnswers[q.id] === idx) {
                label.classList.add('selected');
            }

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'option';
            radio.value = idx;
            radio.checked = userAnswers[q.id] === idx;

            radio.addEventListener('change', () => {
                userAnswers[q.id] = idx;
                // Update styling
                document.querySelectorAll('.option-label').forEach(l => l.classList.remove('selected'));
                label.classList.add('selected');

                // Save to storage immediately
                localStorage.setItem('quizAnswers', JSON.stringify(userAnswers));
            });

            const span = document.createElement('span');
            span.textContent = opt;

            label.appendChild(radio);
            label.appendChild(span);
            div.appendChild(label);
            optionsContainer.appendChild(div);
        });

        // Start Timer
        startTimer();
    }

    function startTimer() {
        let timeLeft = timePerQuestion;
        timerDisplay.textContent = formatTime(timeLeft);
        timerDisplay.style.color = "var(--warning-color)";

        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = formatTime(timeLeft);

            if (timeLeft <= 5) {
                timerDisplay.style.color = "var(--error-color)";
            }

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                handleNext();
            }
        }, 1000);
    }

    function formatTime(seconds) {
        return `00:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    function handleNext() {
        // Validate selection if manual click (timer auto-moves regardless)
        // Requirement: "Prevent moving forward without selecting an answer" 
        // But "Auto move to next question when time ends" implies we might skip?
        // Let's assume on Timer End, if nothing selected, we mark null or just move.
        // If User Click, we enforce selection.

        const isTimerEnd = !event || event.type !== 'click';
        const q = questions[currentQuestionIndex];
        const hasAnswer = userAnswers.hasOwnProperty(q.id);

        if (!isTimerEnd && !hasAnswer) {
            alert("Please select an answer before proceeding.");
            return;
        }

        if (currentQuestionIndex < questions.length - 1) {
            loadQuestion(currentQuestionIndex + 1);
        } else {
            // Finish
            finishQuiz();
        }
    }

    function finishQuiz() {
        clearInterval(timerInterval);
        window.location.href = 'review.html';
    }

    nextBtn.addEventListener('click', handleNext);

    backBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            loadQuestion(currentQuestionIndex - 1);
        }
    });

    // Cleanup on exit
    window.addEventListener('beforeunload', () => {
        clearInterval(timerInterval);
    });
});
