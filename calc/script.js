const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.calc-button');

let currentExpression = "";

const isOperator = (char) => ['÷', '×', '−', '+'].includes(char);

buttons.forEach(button => {
    button.addEventListener('click', () =>{
        const value = button.textContent.trim();

        if (value === 'C') {
            currentExpression = "";
            screen.textContent = "0";
        }
        else if (value === '←') {
            currentExpression = currentExpression.slice(0, -1);
            screen.textContent = currentExpression || "0";
        }

        else if (value === '=') {
            if (!currentExpression) return;

            try {
                let evalString = currentExpression
                    .replace(/÷/g, '/')
                    .replace(/×/g, '*')
                    .replace(/−/g, '-');
                
                if (/[+\-*/]$/.test(evalString)) {
                    throw new Error("Invalid");
                }

                let result = eval(evalString);

                if (!Number.isFinite(result)) {
                    throw new Error("Math error");
                }

                result = Math.round(result * 1e10) / 1e10;

                screen.textContent = result;

                currentExpression = result.toString().replace(/-/g, '-');
            } catch (e) {
                screen.textContent = "Error";
                currentExpression = "";
            }
        }

        else {
            const lastChar = currentExpression.slice(-1);

            if (isOperator(value) && isOperator(lastChar)) {
                currentExpression = currentExpression.slice(0, -1) + value;
            }

            else if (currentExpression === "0" && !isOperator(lastChar)) {
                currentExpression = value;
            }

            else {
                currentExpression += value;
            }

            screen.textContent = currentExpression;
        }
    });
});