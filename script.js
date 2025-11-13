// LENGTH CONVERSION

function convertLength() {
    let lengthValue = parseFloat(document.getElementById("length").value);
    let inUnit = document.getElementById("inLength").value;
    let outUnit = document.getElementById("outLength").value;

    let resultValue;
    // CM AND M
    if (inUnit == "cm" && outUnit == "m") {
        resultValue = lengthValue / 100;
    } else if (inUnit == "m" && outUnit == "cm") {
        resultValue = lengthValue * 100;
    }
    // CM AND KM
    else if (inUnit == "cm" && outUnit == "km") {
        resultValue = lengthValue / 100000;
    } else if (inUnit == "km" && outUnit == "cm") {
        resultValue = lengthValue * 100000;
    }
    // M AND KM
    else if (inUnit == "m" && outUnit == "km") {
        resultValue = lengthValue / 1000;
    } else if (inUnit == "km" && outUnit == "m") {
        resultValue = lengthValue * 1000;
    }
    // SAME VALUE
    else {
        resultValue = lengthValue;
    }

    document.querySelector("#Length .inputSelection").style.display = "none";
    document.querySelector("#Length .resultSelection").style.display = "block";
    document.getElementById("lengthResult").innerText =
        `The result of your calculation: ${resultValue.toFixed(4)} ${outUnit}.`;

    let btn = document.getElementById("convertBtn");
    btn.innerText = "Reset";
    btn.setAttribute("onclick", "resetLength()");
}

function resetLength() {
    document.querySelector("#Length .inputSelection").style.display = "block";
    document.querySelector("#Length .resultSelection").style.display = "none";
    console.log("working");
    let btn = document.getElementById("convertBtn");
    btn.innerText = "Convert";
    btn.setAttribute("onclick", "convertLength()");
}

// WEIGHT CONVERSION
function convertWeight() {
    let weightValue = parseFloat(document.getElementById("weight").value);
    let inUnit = document.getElementById("inWeight").value;
    let outUnit = document.getElementById("outWeight").value;
    let resultValue;

    // GM AND LBS
    if (inUnit == "gm" && outUnit == "lbs") {
        resultValue = weightValue / 453.59237;
    } else if (inUnit == "lbs" && outUnit == "gm") {
        resultValue = weightValue * 453.59237;
    }
    // GM AND KG
    else if (inUnit == "gm" && outUnit == "kg") {
        resultValue = weightValue / 1000;
    } else if (inUnit == "kg" && outUnit == "gm") {
        resultValue = weightValue * 1000;
    }

    // LBS AND KG
    else if (inUnit == "lbs" && outUnit == "kg") {
        resultValue = weightValue * 0.45359237;
    } else if (inUnit == "kg" && outUnit == "lbs") {
        resultValue = weightValue / 0.45359237;
    }

    //SAME UNIT
    else {
        resultValue = weightValue;
    }

    document.querySelector("#Weight .inputSelection").style.display = "none";
    document.querySelector("#Weight .resultSelection").style.display = "block";
    document.getElementById("weightResult").innerText =
        `The result of your calculation: ${resultValue.toFixed(4)} ${outUnit}.`;
}
function resetWeight() {
    document.querySelector("#Weight .inputSelection").style.display = "block";
    document.querySelector("#Weight .resultSelection").style.display = "none";
    console.log("working");
}

// TEMPERTATURE CONVERSION
function convertTemperature() {
    let temperatureValue = parseFloat(
        document.getElementById("temperature").value,
    );
    let inUnit = document.getElementById("inTemperature").value;
    let outUnit = document.getElementById("outTemperature").value;

    let resultValue;

    // C ↔ K
    if (inUnit == "C" && outUnit == "K") {
        resultValue = temperatureValue + 273.15;
    } else if (inUnit == "K" && outUnit == "C") {
        resultValue = temperatureValue - 273.15;
    }
    // C ↔ F
    else if (inUnit == "C" && outUnit == "F") {
        resultValue = (temperatureValue * 9) / 5 + 32;
    } else if (inUnit == "F" && outUnit == "C") {
        resultValue = ((temperatureValue - 32) * 5) / 9;
    }
    // F ↔ K
    else if (inUnit == "F" && outUnit == "K") {
        resultValue = ((temperatureValue - 32) * 5) / 9 + 273.15;
    } else if (inUnit == "K" && outUnit == "F") {
        resultValue = ((temperatureValue - 273.15) * 9) / 5 + 32;
    }
    // Same unit
    else {
        resultValue = temperatureValue;
    }

    document.querySelector("#Temperature .inputSelection").style.display =
        "none";
    document.querySelector("#Temperature .resultSelection").style.display =
        "block";
    document.getElementById("temperatureResult").innerText =
        `The result of your calculation: ${resultValue.toFixed(4)} ${outUnit}.`;

    let btn = document.getElementById(convertBtn);
    btn.innerText = "Reset";
    (btn, setAttribute("onclick", "resetTemperature()"));
}

function resetTemperature() {
    document.querySelector("#Temperature .inputSelection").style.display =
        "block";
    document.querySelector("#Temperature .resultSelection").style.display =
        "none";
    console.log("working");
    let btn = document.getElementById(convertBtn);
    btn.innerText = "Convert";
    (btn, setAttribute("onclick", "convertTemperature()"));
}

// FOR TAB FUNCTION
function openCity(evt, cityName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(cityName).style.display = "block";
    evt.currentTarget.className += " active";
}
