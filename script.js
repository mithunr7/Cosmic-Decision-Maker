// Mode switching
const modeBtns = document.querySelectorAll('.mode-btn');
const decisionModes = document.querySelectorAll('.decision-mode');

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        
        // Update active button
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active mode
        decisionModes.forEach(m => m.classList.remove('active'));
        document.getElementById(mode).classList.add('active');
    });
});

// ===== MAGIC 8-BALL =====
const magicBall = document.getElementById('magicBall');
const magic8Answer = document.getElementById('magic8Answer');

const magic8Answers = [
    "It is certain ✨",
    "Without a doubt 💯",
    "Yes definitely 👍",
    "You may rely on it 🤝",
    "As I see it, yes 👀",
    "Most likely 🎯",
    "Outlook good 🌟",
    "Yes 😊",
    "Signs point to yes ➡️",
    "Reply hazy, try again 🌫️",
    "Ask again later ⏰",
    "Better not tell you now 🤐",
    "Cannot predict now 🔮",
    "Concentrate and ask again 🧘",
    "Don't count on it 🚫",
    "My reply is no 👎",
    "My sources say no 📰",
    "Outlook not so good 😬",
    "Very doubtful 🤔",
    "Absolutely not ❌"
];

magicBall.addEventListener('click', () => {
    magicBall.classList.add('shaking');
    magic8Answer.textContent = '';
    
    setTimeout(() => {
        magicBall.classList.remove('shaking');
        const answer = magic8Answers[Math.floor(Math.random() * magic8Answers.length)];
        magic8Answer.textContent = answer;
    }, 500);
});

// ===== SPIN WHEEL =====
const wheelCanvas = document.getElementById('wheelCanvas');
const ctx = wheelCanvas.getContext('2d');
const wheelInput = document.getElementById('wheelInput');
const wheelOptions = document.getElementById('wheelOptions');
const spinBtn = document.getElementById('spinBtn');
const wheelAnswer = document.getElementById('wheelAnswer');

let options = ['Pizza 🍕', 'Burger 🍔', 'Sushi 🍣', 'Tacos 🌮', 'Pasta 🍝', 'Salad 🥗'];
let currentRotation = 0;

const colors = ['#ff006e', '#fb5607', '#ffbe0b', '#8338ec', '#3a86ff', '#06ffa5'];

function drawWheel() {
    const centerX = wheelCanvas.width / 2;
    const centerY = wheelCanvas.height / 2;
    const radius = 180;
    const sliceAngle = (2 * Math.PI) / options.length;
    
    ctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);
    
    options.forEach((option, i) => {
        // Start from top (270 degrees / -90 degrees) and go clockwise
        const startAngle = i * sliceAngle - Math.PI / 2;
        const endAngle = startAngle + sliceAngle;
        
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(option, radius / 1.5, 5);
        ctx.restore();
    });
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#1a1a2e';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function updateWheelOptions() {
    wheelOptions.innerHTML = options.map((opt, i) => `
        <div class="option-tag">
            ${opt}
            <span class="remove-option" onclick="removeOption(${i})">×</span>
        </div>
    `).join('');
    drawWheel();
}

function removeOption(index) {
    if (options.length > 2) {
        options.splice(index, 1);
        updateWheelOptions();
    }
}

wheelInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && wheelInput.value.trim()) {
        options.push(wheelInput.value.trim());
        wheelInput.value = '';
        updateWheelOptions();
    }
});

spinBtn.addEventListener('click', () => {
    if (options.length < 2) return;
    
    wheelAnswer.textContent = '';
    
    // Reset canvas rotation
    wheelCanvas.style.transform = 'rotate(0deg)';
    wheelCanvas.style.transition = 'none';
    
    // Force reflow
    wheelCanvas.offsetHeight;
    
    const spins = 5 + Math.random() * 5;
    const extraDegrees = Math.random() * 360;
    const totalDegrees = spins * 360 + extraDegrees;
    
    wheelCanvas.style.transition = 'transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    wheelCanvas.style.transform = `rotate(${totalDegrees}deg)`;
    
    setTimeout(() => {
        // Calculate which slice the pointer (at top) is pointing to
        const finalDegrees = totalDegrees % 360;
        const sliceAngle = 360 / options.length;
        
        // Pointer is at top (0 degrees after our adjustment)
        // We need to find which slice is under the pointer
        const winningIndex = Math.floor(((360 - finalDegrees) % 360) / sliceAngle) % options.length;
        
        wheelAnswer.textContent = `🎉 ${options[winningIndex]} 🎉`;
    }, 3000);
});

updateWheelOptions();

// ===== COIN FLIP =====
const coinElement = document.getElementById('coinElement');
const flipBtn = document.getElementById('flipBtn');
const coinAnswer = document.getElementById('coinAnswer');
const headsCount = document.getElementById('headsCount');
const tailsCount = document.getElementById('tailsCount');

let heads = 0;
let tails = 0;

flipBtn.addEventListener('click', () => {
    coinAnswer.textContent = '';
    coinElement.classList.add('flipping');
    
    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    const rotations = 1800 + (result === 'tails' ? 180 : 0);
    
    coinElement.style.transform = `rotateY(${rotations}deg)`;
    
    setTimeout(() => {
        coinElement.classList.remove('flipping');
        if (result === 'heads') {
            heads++;
            headsCount.textContent = heads;
            coinAnswer.textContent = '👑 HEADS!';
        } else {
            tails++;
            tailsCount.textContent = tails;
            coinAnswer.textContent = '🦅 TAILS!';
        }
    }, 1000);
});

// ===== DICE ROLL =====
const diceTypeBtns = document.querySelectorAll('.dice-type-btn');
const diceDisplay = document.getElementById('diceDisplay');
const diceFace = diceDisplay.querySelector('.dice-face');
const rollBtn = document.getElementById('rollBtn');
const diceAnswer = document.getElementById('diceAnswer');

let currentDiceSides = 6;

diceTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        diceTypeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDiceSides = parseInt(btn.dataset.sides);
        diceFace.textContent = '?';
        diceAnswer.textContent = '';
    });
});

rollBtn.addEventListener('click', () => {
    diceAnswer.textContent = '';
    diceFace.classList.add('rolling');
    
    let counter = 0;
    const interval = setInterval(() => {
        diceFace.textContent = Math.floor(Math.random() * currentDiceSides) + 1;
        counter++;
        if (counter > 10) {
            clearInterval(interval);
            const finalRoll = Math.floor(Math.random() * currentDiceSides) + 1;
            diceFace.textContent = finalRoll;
            diceFace.classList.remove('rolling');
            
            let message = `You rolled ${finalRoll}!`;
            if (currentDiceSides === 20) {
                if (finalRoll === 20) message += ' 🎉 CRITICAL HIT!';
                else if (finalRoll === 1) message += ' 💀 CRITICAL FAIL!';
            }
            diceAnswer.textContent = message;
        }
    }, 100);
});

// ===== YES/NO/MAYBE =====
const yesnoOrb = document.getElementById('yesnoOrb');
const yesnoQuestion = document.getElementById('yesnoQuestion');
const yesnoBtn = document.getElementById('yesnoBtn');
const yesnoAnswer = document.getElementById('yesnoAnswer');

const yesnoAnswers = [
    { text: "YES! 🎉", color: "#06ffa5" },
    { text: "ABSOLUTELY! ✨", color: "#06ffa5" },
    { text: "100% YES! 💯", color: "#06ffa5" },
    { text: "GO FOR IT! 🚀", color: "#06ffa5" },
    { text: "NO ❌", color: "#ff006e" },
    { text: "NOPE 🚫", color: "#ff006e" },
    { text: "DEFINITELY NOT 👎", color: "#ff006e" },
    { text: "DON'T DO IT 🛑", color: "#ff006e" },
    { text: "MAYBE 🤔", color: "#ffbe0b" },
    { text: "POSSIBLY 🎲", color: "#ffbe0b" },
    { text: "ASK AGAIN LATER ⏰", color: "#ffbe0b" },
    { text: "UNCLEAR 🌫️", color: "#ffbe0b" }
];

yesnoBtn.addEventListener('click', () => {
    if (!yesnoQuestion.value.trim()) {
        yesnoAnswer.textContent = 'Ask a question first! 🤨';
        yesnoAnswer.style.color = '#ff006e';
        return;
    }
    
    yesnoOrb.classList.add('revealing');
    yesnoAnswer.textContent = '';
    
    setTimeout(() => {
        yesnoOrb.classList.remove('revealing');
        const answer = yesnoAnswers[Math.floor(Math.random() * yesnoAnswers.length)];
        yesnoAnswer.textContent = answer.text;
        yesnoAnswer.style.color = answer.color;
        yesnoAnswer.style.textShadow = `0 0 20px ${answer.color}`;
        
        const orbText = yesnoOrb.querySelector('.orb-text');
        orbText.textContent = answer.text.split(' ')[0];
    }, 800);
});

// Easter egg: Click the orb directly
yesnoOrb.addEventListener('click', () => {
    yesnoBtn.click();
});
