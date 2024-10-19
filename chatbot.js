document.addEventListener('DOMContentLoaded', () => {
    const chatButtons = document.querySelectorAll('.chat-button');
    
    chatButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const step = event.target.getAttribute('data-form-step');
            const value = event.target.getAttribute('data-form-value');

            handleChat(step, value);
        });
    });
});

function handleChat(step, value) {
    // Implement chat handling logic based on step and value
    // Show or hide chat messages based on user responses
    console.log(`Step: ${step}, Value: ${value}`);

    // Example: Show the next agent message
    if (step === "1") {
        document.getElementById('userBlock1').classList.remove('hidden');
        document.getElementById('agentBlock2').classList.remove('hidden');
    }
    // Continue this logic for further steps
}
