document.addEventListener('DOMContentLoaded', function () {
    const inputBox = document.getElementById('inputBox');
    const buttons = document.querySelectorAll('button');

    function isUnsafeToEvaluate(expr) {
        return !/^[0-9+\-*/.%\s]+$/.test(expr);
    }

    function formatNumber(n) {
        if (!Number.isFinite(n)) return null;
        const rounded = parseFloat(n.toFixed(10));
        return String(rounded);
    }

    buttons.forEach(button => {
        button.addEventListener('click', handleButtonClick);
    });

    function handleButtonClick(event) {
        const buttonText = event.target.innerText;

        switch (buttonText) {
            case '=': {
                const expr = inputBox.value.trim();
                if (expr === '') {
                    inputBox.value = '';
                    break;
                }
                if (isUnsafeToEvaluate(expr)) {
                    inputBox.value = 'Error';
                    break;
                }
                try {
                    const result = eval(expr);
                    const formatted = formatNumber(result);
                    inputBox.value = formatted === null ? 'Error' : formatted;
                } catch {
                    inputBox.value = 'Error';
                }
                break;
            }
            case 'AC':
                inputBox.value = '';
                break;
            case 'DEL':
                if (inputBox.value === 'Error') {
                    inputBox.value = '';
                } else {
                    inputBox.value = inputBox.value.slice(0, -1);
                }
                break;
            default:
                if (inputBox.value === 'Error') {
                    inputBox.value = buttonText;
                } else {
                    inputBox.value += buttonText;
                }
                break;
        }
    }
});
