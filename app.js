function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    if (amount === "" || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    let rates = {
        USD: 1,
        PKR: 278,
        EUR: 0.92,
        INR: 83
    };

    let amountInUSD = amount / rates[from];

    let convertedAmount = amountInUSD * rates[to];

    document.getElementById("result").innerText =
        amount + " " + from + " = " + convertedAmount.toFixed(2) + " " + to;
}
