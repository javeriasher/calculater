let display = document.getElementById('display');
        let currentInput = '0';

        function updateDisplay() {
            display.innerText = currentInput;
            if (currentInput.length > 8) {
                display.style.fontSize = '2.2rem';
            } else {
                display.style.fontSize = '3.5rem';
            }
        }

        function appendChar(char) {
            if (currentInput === '0' && char !== '.') {
                currentInput = char;
            } else {
                // Operator repetition check
                let lastChar = currentInput.slice(-1);
                if (['+','-','*','/','%'].includes(lastChar) && ['+','-','*','/','%'].includes(char)) {
                    currentInput = currentInput.slice(0, -1) + char;
                } else {
                    currentInput += char;
                }
            }
            updateDisplay();
        }

        function clearDisplay() {
            currentInput = '0';
            updateDisplay();
        }

        function deleteLast() {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

        function calculate() {
            try {
                // Using eval for simplicity, replacing display symbols with math symbols
                let result = eval(currentInput.replace('×', '*').replace('÷', '/'));
                currentInput = Number(result.toFixed(6)).toString();
                updateDisplay();
            } catch (error) {
                display.innerText = "Error";
                currentInput = '0';
            }
        }

