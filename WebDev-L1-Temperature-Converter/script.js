const temperatureInput =
  document.querySelector(
    "#temperature",
  );
const fromUnit =
  document.querySelector(
    "#fromUnit",
  );

const toUnit =
  document.querySelector(
    "#toUnit",
  );
const convertBtn =
  document.querySelector(
    "#convertBtn",
  );
const result =
  document.querySelector(
    "#result",
  );
convertBtn.addEventListener(
  "click",
  () => {
    const temperature =
      Number(
        temperatureInput.value,
      );
    const from =
      fromUnit.value;
    const to =
      toUnit.value;
    if (
      temperatureInput.value.trim() ===
      ""
    ) {
      result.textContent =
        "Please enter a temperature";
      return;
    }

    if(from==="celsius" && temperature < -273.15){
      result.textContent="temperature cannot be below absolute zero";
      return; 
    }

    if(from ==="fahrenheit"&&temperature < -459.67){
       result.textContent="temperature cannot be below absolute zero";
      return; 
    }
    if(from === "kelvin" && temperature < 0){
      result.textContent =
        "temperature cannot be below absolute zero";
      return; 
    }
   if (
     from ===
     to
   ) {
     result.textContent =
       temperature.toFixed(
         2,
       ) +
       " " +
       fromUnit
         .options[
         fromUnit
           .selectedIndex
       ]
         .text;
     return;
   }

    if (
      from ===
        "celsius" &&
      to ===
        "fahrenheit"
    ) {
      const convertedTemperature =
        (temperature *
          9) /
          5 +
        32;
      result.textContent =
        convertedTemperature.toFixed(2) +
        " °F";
    }
    if (
      from ===
        "fahrenheit" &&
      to ===
        "celsius"
    ) {
      const convertedTemperature =
        ((temperature -
          32) *
          5) /
        9;
      result.textContent =
        convertedTemperature.toFixed(
          2,
        ) +
        " °C";
    }
    if (
      from ===
        "celsius" &&
      to ===
        "kelvin"
    ) {
      const convertedTemperature =
        temperature +
        273.15;
      result.textContent =
        convertedTemperature.toFixed(
          2,
        ) +
        " K";
    }
    if (
      from ===
        "kelvin" &&
      to ===
        "celsius"
    ) {
      const convertedTemperature =
        temperature -
        273.15;
      result.textContent =
        convertedTemperature.toFixed(
          2,
        ) +
        " °C";
    }

    if (
      from ===
        "fahrenheit" &&
      to ===
        "kelvin"
    ) {
      const convertedTemperature =
        (temperature -
          32) *
          5 /
          9 +
        273.15;
      result.textContent =
        convertedTemperature.toFixed(
          2,
        ) +
        " K";
    }
    if (
      from ===
        "kelvin" &&
      to ===
        "fahrenheit"
    ) {
      const convertedTemperature =
        ((temperature -
          273.15) *
          9) /
          5 +
        32;
      result.textContent =
        convertedTemperature.toFixed(
          2,
        ) +
        " °F";
    }
  },
);

// let number = 50.7809;
// console.log(number.toFixed(2));
