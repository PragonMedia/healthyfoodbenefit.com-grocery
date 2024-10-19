// Get references to buttons and message elements
const yesBtn1 = document.getElementById('yesBtn1');
const noBtn1 = document.getElementById('noBtn1');
const helpBtn = document.getElementById('helpBtn');
const infoBtn = document.getElementById('infoBtn');

const userResponseYes1 = document.getElementById('userResponseYes1');
const userResponseNo1 = document.getElementById('userResponseNo1');
const botResponseYes1 = document.getElementById('botResponseYes1');
const botResponseNo1 = document.getElementById('botResponseNo1');
const userResponseHelp = document.getElementById('userResponseHelp');
const userResponseInfo = document.getElementById('userResponseInfo');
const botResponseHelp = document.getElementById('botResponseHelp');
const botResponseInfo = document.getElementById('botResponseInfo');
const userResponseMoreHelp = document.getElementById('userResponseMoreHelp');
const botResponseMoreHelp = document.getElementById('botResponseMoreHelp');

// First Yes/No interaction
yesBtn1.addEventListener('click', () => {
    toggleVisibility(userResponseYes1);
    setTimeout(() => toggleVisibility(botResponseYes1), 1000);
    
    hideButtons(yesBtn1, noBtn1);
    toggleVisibility(helpBtn);
    toggleVisibility(infoBtn);
});

noBtn1.addEventListener('click', () => {
    toggleVisibility(userResponseNo1);
    toggleVisibility(botResponseNo1);
    hideButtons(yesBtn1, noBtn1);
});

// Second interaction (Help/Info)
helpBtn.addEventListener('click', () => {
    toggleVisibility(userResponseHelp);
    toggleVisibility(botResponseHelp);
    hideButtons(helpBtn, infoBtn);
    toggleVisibility(userResponseMoreHelp);
    toggleVisibility(botResponseMoreHelp);
});

infoBtn.addEventListener('click', () => {
    toggleVisibility(userResponseInfo);
    toggleVisibility(botResponseInfo);
    hideButtons(helpBtn, infoBtn);
});

// Function to toggle visibility
function toggleVisibility(element) {
    element.classList.toggle('hidden');
}

// Function to hide buttons
function hideButtons(...buttons) {
    buttons.forEach(button => button.style.display = 'none');
}
