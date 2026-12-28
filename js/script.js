// ---------- Settings ----------
const MAX_HEARTS = 5;

const healthTips = [
    "Keep a glass of water next to you while you study.",
    "Go to bed at the same time every night, even at weekends.",
    "Add one extra vegetable to your next meal.",
    "Sitting for a long time? Stand up and stretch every hour.",
    "Try five slow breaths when you feel stressed.",
    "Take the stairs instead of the lift today.",
    "Swap one processed snack for fruit or nuts.",
    "Spend some time outside in daylight.",
    "Check when your next health check-up is due.",
    "Put your phone away half an hour before sleep."
];

// ---------- State ----------
let hearts = MAX_HEARTS;
let lastTipIndex = null;
let correctAnswer = null;

// ---------- Elements ----------
const heartsBox = document.getElementById("healthPoints");
const tipText = document.getElementById("healthTips");
const tipButton = document.getElementById("btnHealthTips");
const refillButton = document.getElementById("btnRecharge");
const refillWindow = document.getElementById("refillWindow");
const refillForm = document.getElementById("refillForm");
const equationText = document.getElementById("equationText");
const equationInput = document.getElementById("equationInput");
const equationError = document.getElementById("equationError");

// Random whole number from min to max (both included)
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ---------- Hearts and tips ----------
function updateHearts() {
    heartsBox.innerHTML = "";
    for (let i = 0; i < MAX_HEARTS; i++) {
        const heart = document.createElement("img");
        heart.src = "img/heart.png";
        heart.alt = "";
        if (i >= hearts) heart.classList.add("empty");
        heartsBox.appendChild(heart);
    }
    heartsBox.setAttribute("role", "img");
    heartsBox.setAttribute("aria-label", `${hearts} of ${MAX_HEARTS} hearts left`);

    // Show only the button that is useful right now
    tipButton.classList.toggle("hidden", hearts === 0);
    refillButton.classList.toggle("hidden", hearts > 0);
}

function showHealthTip() {
    let index;
    do {
        index = randomNumber(0, healthTips.length - 1);
    } while (index === lastTipIndex); // never the same tip twice in a row

    lastTipIndex = index;
    tipText.textContent = healthTips[index];
    hearts--;
    updateHearts();
}

// ---------- Refill window ----------
function newEquation() {
    const a = randomNumber(2, 12);
    const b = randomNumber(2, 12);
    const operator = ["+", "-", "×"][randomNumber(0, 2)];

    if (operator === "+") correctAnswer = a + b;
    if (operator === "-") correctAnswer = a - b;
    if (operator === "×") correctAnswer = a * b;

    equationText.textContent = `${a} ${operator} ${b} = ?`;
}

function openRefillWindow() {
    equationInput.value = "";
    equationError.textContent = "";
    newEquation();
    refillWindow.showModal();
}

function checkAnswer(event) {
    event.preventDefault(); // stop the form from reloading the page

    if (Number(equationInput.value) === correctAnswer) {
        hearts = MAX_HEARTS;
        tipText.textContent = "Hearts refilled. Ready for more tips?";
        updateHearts();
        refillWindow.close();
    } else {
        equationError.textContent = "Not quite. Try again.";
        equationInput.select();
    }
}

// ---------- Nutrients from the JSON file ----------
async function loadNutrients() {
    const list = document.getElementById("nutrientList");
    try {
        const response = await fetch("js/nutrients.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const nutrients = await response.json();

        list.innerHTML = nutrients.map((item) => `
            <li>
                <img src="img/vitamins/${item.image}" alt="">
                <h3>${item.name}</h3>
                <p>${item.role}</p>
                <p class="foods"><b>Found in</b> ${item.foods}</p>
            </li>`).join("");
    } catch (error) {
        console.error("Could not load nutrients:", error);
        list.innerHTML = "<li>The list could not be loaded. Open the site through a web server.</li>";
    }
}

// ---------- Start ----------
tipButton.addEventListener("click", showHealthTip);
refillButton.addEventListener("click", openRefillWindow);
refillForm.addEventListener("submit", checkAnswer);
document.getElementById("btnClose").addEventListener("click", () => refillWindow.close());

updateHearts();
loadNutrients();
