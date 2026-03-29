const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Atualiza visor
function updateDisplay(value) {
    display.textContent = value || "0";
}

// Verifica se o último caractere é operador
function lastCharIsOperator() {
    return /[+\-*/]$/.test(currentInput.trim());
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        // NÚMEROS
        if (button.classList.contains("number")) {
            currentInput += value;
            updateDisplay(currentInput);
            return;
        }

        // OPERADORES
        if (button.classList.contains("operator")) {
            // Impede dois operadores seguidos
            if (currentInput === "" || lastCharIsOperator()) {
                return;
            }

            currentInput += ` ${value} `;
            updateDisplay(currentInput);
            return;
        }

        // LIMPAR
        if (button.classList.contains("clear")) {
            currentInput = "";
            updateDisplay("0");
            return;
        }

        // IGUAL
        if (button.classList.contains("equal")) {
            try {
                const result = eval(currentInput);
                updateDisplay(result);
                currentInput = result.toString();
            } catch (error) {
                updateDisplay("Erro");
                currentInput = "";
            }
        }
    });
});