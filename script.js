// const number = -5

// if (number > 0) {
//   console.log("Positive");
// } else if (number < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }

// const isRaining = true

// if (isRaining === true) {
//     console.log("Take an umbrella")
// } else {
//     console.log("Enjoy the sunshine")
// }


// const score = 55

// if (score >= 70) {
//     console.log("Distinction")
// } else if (score >= 50 && score <= 69) {
//     console.log("Credit")
// } else if (score >= 40 && score <= 49) {
//     console.log("Pass")
// } else {
//     console.log("Fail")
// }

// Section for AGE CHECKER

function checkAge() {
    
    const age = Number(document.getElementById("ageInput").value);
    const result = document.getElementById("result")

    if (age <=0 || isNaN(age)) {
        result.style.color = "red"
        result.textContent = " Please enter a valid age";
    } else if (age <= 13) {
        result.style.color = "#e67919";
        result.textContent = "👶 You're still a child";
    } else if(age <= 18) {
        result.style.color = "#030405";
        result.textContent = "🧑 You're a teenager";
    } else if (age <= 65 ) {
        result.style.color = "green";
         result.textContent = "🧑 You are an adult!";
    } else {
         result.style.color = "#f6f6f7";
        result.textContent = "👴 You are a senior citizen!";
    }
}