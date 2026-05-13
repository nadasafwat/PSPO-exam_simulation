// ========== STATE ==========
let currentQ = 0;
let answers = {};       // {qIndex: [selectedOptionIndices]}
let flags = new Set();
let timerInterval = null;
let timeRemaining = 60 * 60; // 60 minutes in seconds
let examStartTime = null;
let examEndTime = null;
let shuffledQuestions = [];
let optionMaps = [];    // maps shuffled option index → original index

// ========== INIT ==========
function startExam() {
    shuffledQuestions = shuffleArray([...QUESTIONS]);
    optionMaps = shuffledQuestions.map(q => {
        const indices = q.opts.map((_, i) => i);
        const shuffled = shuffleArray(indices);
        return shuffled;
    });
    answers = {};
    flags = new Set();
    currentQ = 0;
    timeRemaining = 60 * 60;
    examStartTime = Date.now();
    examEndTime = null;

    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('exam-screen').classList.add('active');
    buildNavigator();
    renderQuestion();
    startTimer();
}

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ========== TIMER ==========
function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const m = Math.floor(timeRemaining / 60);
    const s = timeRemaining % 60;
    document.getElementById('timer-display').textContent =
        `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    const timer = document.getElementById('timer');
    timer.classList.remove('warning','danger');
    if (timeRemaining <= 300) timer.classList.add('danger');
    else if (timeRemaining <= 600) timer.classList.add('warning');
}

// ========== RENDER QUESTION ==========
function renderQuestion() {
    const q = shuffledQuestions[currentQ];
    const map = optionMaps[currentQ];

    document.getElementById('question-counter').textContent = `Question ${currentQ + 1} of ${shuffledQuestions.length}`;
    document.getElementById('question-domain').textContent = q.domain;
    document.getElementById('question-text').textContent = q.q;

    const hint = document.getElementById('multi-select-hint');
    if (q.multi && q.multi > 1) {
        hint.style.display = 'block';
        hint.textContent = `⚠️ Select ${q.multi} answers`;
    } else {
        hint.style.display = 'none';
    }

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    const letters = 'ABCDEFGH';
    const selected = answers[currentQ] || [];

    map.forEach((origIdx, dispIdx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn' + (selected.includes(origIdx) ? ' selected' : '');
        btn.innerHTML = `<span class="option-letter">${letters[dispIdx]}</span><span class="option-text">${q.opts[origIdx]}</span>`;
        btn.onclick = () => selectOption(origIdx, q);
        container.appendChild(btn);
    });

    // Navigation buttons
    document.getElementById('prev-btn').disabled = currentQ === 0;
    document.getElementById('next-btn').textContent = currentQ === shuffledQuestions.length - 1 ? 'Finish →' : 'Next →';

    // Flag button
    document.getElementById('flag-btn').classList.toggle('flagged', flags.has(currentQ));

    // Progress bar
    const pct = ((currentQ + 1) / shuffledQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';

    updateNavigator();
}

function selectOption(origIdx, q) {
    const isMulti = q.multi && q.multi > 1;
    let selected = answers[currentQ] || [];

    if (isMulti) {
        if (selected.includes(origIdx)) {
            selected = selected.filter(i => i !== origIdx);
        } else {
            if (selected.length >= q.multi) selected.shift();
            selected.push(origIdx);
        }
    } else {
        selected = selected.includes(origIdx) ? [] : [origIdx];
    }

    answers[currentQ] = selected;
    renderQuestion();
}

// ========== NAVIGATION ==========
function nextQuestion() {
    if (currentQ < shuffledQuestions.length - 1) {
        currentQ++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQ > 0) {
        currentQ--;
        renderQuestion();
    }
}

function goToQuestion(idx) {
    currentQ = idx;
    renderQuestion();
}

function toggleFlag() {
    if (flags.has(currentQ)) flags.delete(currentQ);
    else flags.add(currentQ);
    document.getElementById('flag-btn').classList.toggle('flagged', flags.has(currentQ));
    updateNavigator();
}

// ========== NAVIGATOR ==========
function buildNavigator() {
    const grid = document.getElementById('navigator-grid');
    grid.innerHTML = '';
    for (let i = 0; i < shuffledQuestions.length; i++) {
        const cell = document.createElement('div');
        cell.className = 'nav-cell';
        cell.textContent = i + 1;
        cell.onclick = () => goToQuestion(i);
        grid.appendChild(cell);
    }
}

function updateNavigator() {
    const cells = document.querySelectorAll('.nav-cell');
    let answeredCount = 0, flaggedCount = 0;
    cells.forEach((cell, i) => {
        cell.className = 'nav-cell';
        if (i === currentQ) cell.classList.add('current');
        if (answers[i] && answers[i].length > 0) { cell.classList.add('answered'); answeredCount++; }
        if (flags.has(i)) { cell.classList.add('flagged'); flaggedCount++; }
    });
    document.getElementById('nav-answered').textContent = `${answeredCount} answered`;
    document.getElementById('nav-flagged').textContent = `${flaggedCount} flagged`;
    document.getElementById('nav-remaining').textContent = `${shuffledQuestions.length - answeredCount} remaining`;
}

function toggleNavigator() {
    document.getElementById('question-navigator').classList.toggle('navigator-hidden');
}

// ========== SUBMIT ==========
function confirmSubmit() {
    const unanswered = shuffledQuestions.length - Object.keys(answers).filter(k => answers[k].length > 0).length;
    const modal = document.getElementById('confirm-modal');
    let msg = '';
    if (unanswered > 0) msg = `You have <strong>${unanswered} unanswered question(s)</strong>. `;
    if (flags.size > 0) msg += `You have <strong>${flags.size} flagged question(s)</strong>. `;
    msg += 'Are you sure you want to submit?';
    document.getElementById('modal-message').innerHTML = msg;
    modal.classList.add('visible');
}

function closeModal() {
    document.getElementById('confirm-modal').classList.remove('visible');
}

function submitExam() {
    closeModal();
    clearInterval(timerInterval);
    examEndTime = Date.now();
    document.getElementById('exam-screen').classList.remove('active');
    showResults();
}

// ========== RESULTS ==========
function showResults() {
    const results = calculateResults();
    const screen = document.getElementById('results-screen');
    screen.classList.add('active');

    const passed = results.correct >= 68;
    const pct = Math.round((results.correct / shuffledQuestions.length) * 100);

    // Badge
    const badge = document.getElementById('results-badge');
    badge.textContent = passed ? '✅ PASSED' : '❌ FAILED';
    badge.className = 'results-badge ' + (passed ? 'pass' : 'fail');

    // Title
    document.getElementById('results-title').textContent = passed ? 'Congratulations!' : 'Keep Studying!';
    document.getElementById('results-subtitle').textContent = passed
        ? `You scored ${pct}% — you are ready for the real PSPO I exam!`
        : `You scored ${pct}% — you need 85% (68/80) to pass. Review your weak areas.`;

    // Score circle
    const arc = document.getElementById('score-arc');
    arc.className = 'score-arc ' + (passed ? 'pass' : 'fail');
    const circumference = 2 * Math.PI * 85;
    const offset = circumference - (pct / 100) * circumference;
    setTimeout(() => { arc.style.strokeDashoffset = offset; }, 100);

    document.getElementById('score-percent').textContent = pct + '%';
    document.getElementById('score-fraction').textContent = `${results.correct}/${shuffledQuestions.length}`;

    // Stats
    document.getElementById('stat-correct').textContent = results.correct;
    document.getElementById('stat-incorrect').textContent = results.incorrect;
    document.getElementById('stat-unanswered').textContent = results.unanswered;

    const elapsed = Math.floor((examEndTime - examStartTime) / 1000);
    const em = Math.floor(elapsed / 60), es = elapsed % 60;
    document.getElementById('stat-time').textContent = `${String(em).padStart(2,'0')}:${String(es).padStart(2,'0')}`;

    // Domain breakdown
    const domainBars = document.getElementById('domain-bars');
    domainBars.innerHTML = '';
    for (const [domain, data] of Object.entries(results.domains)) {
        const dpct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
        const cls = dpct >= 85 ? 'good' : dpct >= 60 ? 'ok' : 'bad';
        domainBars.innerHTML += `
            <div class="domain-bar-item">
                <div class="domain-bar-label"><span>${domain}</span><span>${data.correct}/${data.total} (${dpct}%)</span></div>
                <div class="domain-bar-track"><div class="domain-bar-fill ${cls}" style="width:${dpct}%"></div></div>
            </div>`;
    }
}

function calculateResults() {
    let correct = 0, incorrect = 0, unanswered = 0;
    const domains = {};

    shuffledQuestions.forEach((q, i) => {
        if (!domains[q.domain]) domains[q.domain] = { correct: 0, total: 0 };
        domains[q.domain].total++;

        const userAns = answers[i] || [];
        if (userAns.length === 0) {
            unanswered++;
        } else {
            const isCorrect = arraysEqual(userAns.sort(), q.correct.sort());
            if (isCorrect) { correct++; domains[q.domain].correct++; }
            else { incorrect++; }
        }
    });

    return { correct, incorrect, unanswered, domains };
}

function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => v === b[i]);
}

// ========== REVIEW ==========
function reviewAnswers() {
    document.getElementById('results-screen').classList.remove('active');
    document.getElementById('review-screen').classList.add('active');
    renderReview('all');
}

function backToResults() {
    document.getElementById('review-screen').classList.remove('active');
    document.getElementById('results-screen').classList.add('active');
}

function filterReview(type, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderReview(type);
}

function renderReview(filter) {
    const list = document.getElementById('review-list');
    list.innerHTML = '';
    const letters = 'ABCDEFGH';

    shuffledQuestions.forEach((q, i) => {
        const userAns = answers[i] || [];
        const isCorrect = userAns.length > 0 && arraysEqual(userAns.sort(), q.correct.sort());
        const isUnanswered = userAns.length === 0;
        const status = isUnanswered ? 'unanswered' : (isCorrect ? 'correct' : 'incorrect');

        if (filter !== 'all' && filter !== status) return;

        const map = optionMaps[i];
        let optsHtml = '';
        map.forEach((origIdx, dispIdx) => {
            const isCorrectOpt = q.correct.includes(origIdx);
            const isUserSelected = userAns.includes(origIdx);
            let cls = '';
            if (isCorrectOpt) cls = 'ro-correct';
            else if (isUserSelected && !isCorrectOpt) cls = 'ro-user-wrong';

            const marker = isCorrectOpt ? '✅' : (isUserSelected && !isCorrectOpt ? '❌' : '');
            optsHtml += `<div class="review-opt ${cls}">${letters[dispIdx]}. ${q.opts[origIdx]} ${marker}</div>`;
        });

        const item = document.createElement('div');
        item.className = `review-item ri-${status}`;
        item.innerHTML = `
            <div class="review-q-header">
                <span class="review-q-num">Q${i + 1} — ${q.domain}</span>
                <span class="review-q-status ${status}">${status.toUpperCase()}</span>
            </div>
            <div class="review-q-text">${q.q}</div>
            <div class="review-options">${optsHtml}</div>
            <div class="review-explanation"><strong>📖 Explanation:</strong> ${q.explain}</div>`;
        list.appendChild(item);
    });

    // Update incorrect count on filter button
    const incorrectCount = shuffledQuestions.filter((q, i) => {
        const ua = answers[i] || [];
        return ua.length > 0 && !arraysEqual(ua.sort(), q.correct.sort());
    }).length;
    const ib = document.getElementById('filter-incorrect-btn');
    if (ib) ib.textContent = `Incorrect (${incorrectCount})`;
}

function retakeExam() {
    document.getElementById('results-screen').classList.remove('active');
    document.getElementById('review-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
    // Reset score circle
    document.getElementById('score-arc').style.strokeDashoffset = 534;
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('exam-screen').classList.contains('active')) return;
    if (e.key === 'ArrowRight') nextQuestion();
    else if (e.key === 'ArrowLeft') prevQuestion();
    else if (e.key === 'f' || e.key === 'F') toggleFlag();
});
