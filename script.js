function getSolution() {

    let problem = document.getElementById("problem").value;
    let solution = "";

    if (problem == "dry") {
        solution = "Cause: Lack of water or extreme heat.\nSolution: Water regularly, check soil moisture, and protect the plant from excessive sunlight.";
    }
    else if (problem == "yellow") {
        solution = "Cause: Nitrogen deficiency.\nSolution: Apply nitrogen fertilizer and avoid overwatering.";
    }
    else if (problem == "pest") {
        solution = "Cause: Insect attack.\nSolution: Spray neem oil or a recommended pesticide.";
    }
    else if (problem == "flower") {
        solution = "Cause: Nutrient deficiency.\nSolution: Apply phosphorus fertilizer and provide enough sunlight.";
    }
    else if (problem == "root") {
        solution = "Cause: Excess watering.\nSolution: Improve drainage and reduce watering.";
    }
    else if (problem == "spots") {
        solution = "Cause: Fungal disease.\nSolution: Remove affected leaves and use a fungicide.";
    }
    else {
        solution = "Please select a problem.";
    }

    document.getElementById("result").innerText = solution;
}