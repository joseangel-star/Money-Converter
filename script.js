
// Get HTML elements
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertButton = document.getElementById("convertButton");

const result = document.getElementById("result");
const conversionStatus = document.getElementById("conversionStatus");
const error = document.getElementById("error");
const resultContainer = document.getElementById("resultContainer");

const exchangeRates = {
    USD: 939.3233,
    EUR: 1014.0371,
    VES: 1
};

convertButton.addEventListener("click", function() {

    // Get the user's input
    const amountValue = amount.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Clear previous messages
    error.textContent = "";
    conversionStatus.textContent = "";

    // Check if the amount is empty
    if (amountValue.trim() === "") {
        error.textContent = "Por favor, ingrese un cantidad";
        return;
    }

    // Check if both currencies are the same
    if (from === to) {
        error.textContent = "No puedes convertir la misma moneda, intentelo de nuevo.";
        return;
    }

    if (amount.value == 0) {
        error.textContent = "Por favor intentelo de nuevo, la cantidad tiene que ser mayor 0";
        return;
    }

    // Convert the amount
    const amountNumber = Number(amountValue);

    const convertedAmount =
        (amountNumber * exchangeRates[from]) / exchangeRates[to];

    // Display the conversion result
    result.textContent = convertedAmount.toFixed(2) + " " + to;

    conversionStatus.textContent =
        amountNumber + " " + from + " = " +
        convertedAmount.toFixed(2) + " " + to;
});


