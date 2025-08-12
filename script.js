const celsiusInput = document.getElementById("celsius");
const fahrenheitInput = document.getElementById("fahrenheit");
const kelvinInput = document.getElementById("kelvin");

function roundNum(num) {
    return Math.round(num * 100) / 100;
}

celsiusInput.addEventListener("input", function () {
    const celsius = parseFloat(celsiusInput.value);
    if (!isNaN(celsius)) {
        fahrenheitInput.value = roundNum((celsius * 9/5) + 32);
        kelvinInput.value = roundNum(celsius + 273.15);
    } else {
        fahrenheitInput.value = "";
        kelvinInput.value = "";
    }
});

fahrenheitInput.addEventListener("input", function () {
    const fahrenheit = parseFloat(fahrenheitInput.value);
    if (!isNaN(fahrenheit)) {
        celsiusInput.value = roundNum((fahrenheit - 32) * 5/9);
        kelvinInput.value = roundNum(((fahrenheit - 32) * 5/9) + 273.15);
    } else {
        celsiusInput.value = "";
        kelvinInput.value = "";
    }
});

kelvinInput.addEventListener("input", function () {
    const kelvin = parseFloat(kelvinInput.value);
    if (!isNaN(kelvin)) {
        celsiusInput.value = roundNum(kelvin - 273.15);
        fahrenheitInput.value = roundNum(((kelvin - 273.15) * 9/5) + 32);
    } else {
        celsiusInput.value = "";
        fahrenheitInput.value = "";
    }
});