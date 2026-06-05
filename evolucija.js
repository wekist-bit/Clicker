/*Mainīgie dati*/
let score = 0;
let pointsPerClick = 1;
let pointsPerSecond = 0;
let upgradeLevel = 0;
let upgradeCost = 50; 
let autoInterval = null; 
let rebirthing = false; // Noņemts 'is'

/*Izmēri*/
let circleSize = 90; 

/*Klikšķu efekta mainīgie*/
let clickCount = 0; 
let animatingEffect = false; // Noņemts 'is'

/*Fāzes*/
const phases = [
    { name: "Zilais Milzis", circle: "#00d2ff", glow: "#00d2ff" },
    { name: "Dzeltenais Pārmilzis", circle: "#ffd700", glow: "#ffd700" },
    { name: "Sarkanais Pārmilzis", circle: "#ff4b2b", glow: "#ff4b2b" },
    { name: "Supernovas Sprādziens", circle: "#ffffff", glow: "#ffffff" },
    { name: "Melnais Caurums", circle: "#000000", glow: "#ff6600" }
];

/*Elementi*/
const scoreDisplay = document.getElementById('score');
const clickValueDisplay = document.getElementById('click-value');
const autoInfoDisplay = document.getElementById('auto-info');
const autoValueDisplay = document.getElementById('auto-value');
const phaseTitle = document.getElementById('phase-title');
const circle = document.getElementById('click-circle');
const upgradeBtn = document.getElementById('upgrade-btn');

const scoreArea = document.getElementById('score-area');
const infoArea = document.getElementById('info-area');

/*Zvaigznes izmērs*/
function updateCircleSize() {
    circle.style.width = circleSize + "px";
    circle.style.height = circleSize + "px";
}

/*Apmaksa*/
function updateUpgradeButton() {
    if (rebirthing) return; 

    if (upgradeLevel === phases.length - 1) {
        if (score >= 2070) {
            upgradeBtn.disabled = false;
            upgradeBtn.style.backgroundColor = phases[0].circle;
            upgradeBtn.style.color = "#000"; 
            upgradeBtn.textContent = "Atgriešanās dzīvē";
        } else {
            upgradeBtn.disabled = true;
            upgradeBtn.style.backgroundColor = ""; 
            upgradeBtn.style.color = "";
            upgradeBtn.textContent = `Sakrāj 2070 zibšņus (${score}/2070)`;
        }
        return;
    }

    if (score >= upgradeCost) {
        upgradeBtn.disabled = false;
    } else {
        upgradeBtn.disabled = true;
    }
}

/*Poga*/
circle.addEventListener('click', () => {
    if (rebirthing) return; 
    
    if (animatingEffect) return;

    score += pointsPerClick;
    scoreDisplay.textContent = score;
    updateUpgradeButton();

    clickCount++;

    if (clickCount === 20) {
        clickCount = 0; 
        animatingEffect = true; 

        // 1. SOLIS: Saraujas par -10px
        circle.style.width = (circleSize - 10) + "px";
        circle.style.height = (circleSize - 10) + "px";

        // 2. SOLIS: Izplešas par +10px
        setTimeout(() => {
            if (!rebirthing) {
                circle.style.width = (circleSize + 10) + "px";
                circle.style.height = (circleSize + 10) + "px";
            }
        }, 500);

        // 3. SOLIS: Atgriežas sākuma stāvoklī
        setTimeout(() => {
            if (!rebirthing) {
                updateCircleSize();
            }
            animatingEffect = false; 
        }, 1000);
    }
});

/*Atgriešanās sākumā*/
function startRebirthAnimation() {
    alert("Apsveicu! Tu pabeidzi zvaigznes ciklu un tas ir noslēdzies!");

    rebirthing = true;
    animatingEffect = false;
    clickCount = 0;
    
    scoreArea.style.visibility = "hidden";
    infoArea.style.visibility = "hidden";
    upgradeBtn.style.visibility = "hidden";

    if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
    }

    let currentAnimLevel = phases.length - 1; 

    let rebirthInterval = setInterval(() => {
        currentAnimLevel--; 

        if (currentAnimLevel >= 0) {
            const p = phases[currentAnimLevel];
            phaseTitle.textContent = p.name;
            phaseTitle.style.color = p.glow;
            circle.style.backgroundColor = p.circle;
            
            circleSize = 90 + (currentAnimLevel * 37.5);
            updateCircleSize();
            
            if (currentAnimLevel === phases.length - 1) {
                circle.style.boxShadow = `0 0 40px ${p.glow}, 0 0 80px #ff3300, inset 0 0 20px rgba(255,102,0,0.6)`;
            } else {
                circle.style.boxShadow = `0 0 30px ${p.glow}, 0 0 60px ${p.glow}66`;
            }
        } else {
            clearInterval(rebirthInterval);
            completeReset();
        }
    }, 1000);
}

/*Restarts*/
function completeReset() {
    score = 0;
    pointsPerClick = 1;
    pointsPerSecond = 0;
    upgradeLevel = 0;
    upgradeCost = 50;
    rebirthing = false;
    animatingEffect = false;
    clickCount = 0;
    
    circleSize = 90; 
    updateCircleSize();

    scoreDisplay.textContent = score;
    clickValueDisplay.textContent = pointsPerClick;
    autoInfoDisplay.style.display = "none";
    
    scoreArea.style.visibility = "visible";
    infoArea.style.visibility = "visible";
    
    upgradeBtn.style.visibility = "visible";
    upgradeBtn.style.backgroundColor = "";
    upgradeBtn.style.color = "";
    upgradeBtn.textContent = `Evolucionēt (Maksā ${upgradeCost})`;

    const startPhase = phases[0];
    phaseTitle.textContent = startPhase.name;
    phaseTitle.style.color = startPhase.glow;
    circle.style.backgroundColor = startPhase.circle;
    circle.style.boxShadow = `0 0 30px ${startPhase.glow}, 0 0 60px rgba(0, 210, 255, 0.4)`;

    updateUpgradeButton();
}

/*Galvenās pogas*/
upgradeBtn.addEventListener('click', () => {
    if (rebirthing) return;

    if (upgradeLevel === phases.length - 1) {
        if (score >= 2070) {
            startRebirthAnimation();
        }
        return;
    }

    if (score >= upgradeCost && upgradeLevel < phases.length - 1) {
        score -= upgradeCost;
        scoreDisplay.textContent = score;

        upgradeLevel++;

        /*Izmēri*/
        circleSize = 90 + (upgradeLevel * 37.5);
        updateCircleSize();

        pointsPerClick = pointsPerClick * 2;
        clickValueDisplay.textContent = pointsPerClick;

        /*AUTOCLICKER*/
        if (upgradeLevel === 2) {
            pointsPerSecond = 2;
            autoInfoDisplay.style.display = "block";
            autoValueDisplay.textContent = pointsPerSecond;

            autoInterval = setInterval(() => {
                score += pointsPerSecond;
                scoreDisplay.textContent = score;
                updateUpgradeButton();
            }, 1000);

        } else if (upgradeLevel > 2) {
            pointsPerSecond = pointsPerSecond * 3;
            autoValueDisplay.textContent = pointsPerSecond;
        }

        /*Cenas*/
        if (upgradeLevel === 1) {
            upgradeCost = 150;
        } else {
            upgradeCost = upgradeCost * 2;
        }

        if (upgradeLevel < phases.length - 1) {
            upgradeBtn.textContent = `Evolucionēt (Maksā ${upgradeCost})`;
        }

        /*Efekti*/
        const currentPhase = phases[upgradeLevel];
        phaseTitle.textContent = currentPhase.name;
        phaseTitle.style.color = currentPhase.glow;
        circle.style.backgroundColor = currentPhase.circle;
        
        if (upgradeLevel === phases.length - 1) {
            circle.style.boxShadow = `0 0 40px ${currentPhase.glow}, 0 0 80px #ff3300, inset 0 0 20px rgba(255,102,0,0.6)`;
        } else {
            circle.style.boxShadow = `0 0 30px ${currentPhase.glow}, 0 0 60px ${currentPhase.glow}66`;
        }

        updateUpgradeButton();
    }
});

/*Sākums*/
updateCircleSize(); 
updateUpgradeButton();