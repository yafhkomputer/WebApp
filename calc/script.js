const screen = document.querySelector('.screen');
const buttons = document.querySelector('.calc-button');

let currentExpression = ";"

const isOperator = (char) => ['&divide;', '&times;', '&minus', '&plus'].includes(char);

buttons.forEach(button => {
    button.addEventListener('click', () =>{
        const value = button.textContent.trim();

        if (value === 'C') {
            currentExpression = "";
            screen.textContent = "0";
        }
        else if (value === '&larr;') {
            currentExpression = currentExpression.slice(0, -1);
            screen.textContent = currentExpression || "0";
        }

        else if (value === '&equals;') {
            if (!currentExpression) return;

            try {
                let evalString = currentExpression
                    .replace(/&divide;/g, '/')
                    .replace(/&times;/g, '*')
                    .replace(/&minus;/g, '-')
                    .replace(/&plus;/g, '+');
                
                    if (/[+-*/]$/.test(evalString)) {
                        throw new Error("Invalid");
                        
                    }
            }
        }
    })
})