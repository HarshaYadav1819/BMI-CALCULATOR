function calculateBMI() {
    let name = document.getElementById("name").value.trim();
    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value); 

    
    if (name === "" || weight <= 0 || height <= 0) {
        document.getElementById("result").innerText = "⚠ Please fill all fields!";
        document.getElementById("result").style.color = "black";
        return;
    }

    
    let heightInMeters = height / 100;

    
    let bmi = weight / (heightInMeters * heightInMeters);

    
    let category = "";
    let color = "";
    if (bmi < 18.5) {
        category = "UNDER WEIGHT";
        color = "blue";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "NORMAL WEIGHT";
        color = "green";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "OVER WEIGHT";
        color = "orange";
    } else {
        category = "OBESITY";
        color = "red";
    }

    
    let result = document.getElementById("result");
    result.innerText = "Hello " + name + ", your BMI is " + bmi.toFixed(2) + " (" + category + ")";
    result.style.color = color;
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";
    document.getElementById("result").innerText = "";
    document.getElementById("result").style.color = "black";
}
