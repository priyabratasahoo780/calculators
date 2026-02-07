let screen = document.getElementById('screen');

function appendToScreen(value) {
    const lastChar = screen.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];
    
    if (screen.value === '' && (operators.includes(value)) && value !== '-' && value !== '.') {
        return;
    }
    
    if (operators.includes(lastChar) && operators.includes(value)) {
        screen.value = screen.value.slice(0, -1) + value;
        return;
    }
    
    screen.value += value;
}

function clearScreen() {
    screen.value = '';
}

function deleteChar() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        if (screen.value === '') return;
        
        let result = eval(screen.value);
        
        if (!Number.isInteger(result) && !isNaN(result)) {
            result = parseFloat(result.toFixed(8));
        }
        
        if (isNaN(result) || !isFinite(result)) {
            throw new Error('Invalid calculation');
        }
        
        screen.value = result;
        
        screen.style.color = '#fff';
        screen.style.textShadow = '0 0 20px #fff, 0 0 40px #ff00ff';
        setTimeout(() => {
            screen.style.color = '#00ff00';
            screen.style.textShadow = '0 0 10px #00ff00';
        }, 300);
        
    } catch (error) {
        const originalValue = screen.value;
        screen.value = 'Error';
        setTimeout(() => {
            if (screen.value === 'Error') {
                clearScreen();
            }
        }, 1500);
    }
}

document.addEventListener('keydown', function(event) {
    let key = event.key;
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '%', 'Enter', 'Backspace', 'Escape', 'c', 'C'];
    
    if (allowedKeys.includes(key)) {
        event.preventDefault();
        
        if (key === 'Enter') {
            calculate();
        } else if (key === 'Backspace') {
            deleteChar();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            clearScreen();
            key = 'c'; // Normalize for data-key
        } else {
            appendToScreen(key);
        }
        
        simulateButtonPress(key);
    }
});

function simulateButtonPress(key) {
    // Normalize key for selection
    if (key === 'Enter') key = 'Enter';
    if (key === 'Backspace') key = 'Backspace';
    if (key.toLowerCase() === 'c') key = 'c';

    const btn = document.querySelector(`.btn[data-key="${key}"]`);
    if (btn) {
        // Add active style
        btn.style.transform = 'scale(0.95)';
        btn.style.boxShadow = 'inset 0 0 10px rgba(255,255,255,0.5)';
        btn.style.background = 'rgba(255, 255, 255, 0.2)';
        
        setTimeout(() => {
            btn.style.transform = '';
            btn.style.boxShadow = '';
            btn.style.background = '';
        }, 100);
    }
}
