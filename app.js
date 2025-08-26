
function playGame(userChoice) {
    document.getElementById("user-choice").textContent = userChoice

    var compChoice = generateComputerChoice()
    document.getElementById("computer-choice").textContent = compChoice
    updateImgs(userChoice, compChoice)
    const result = getresult(userChoice, compChoice)
    document.getElementById("result").textContent = result
}

function generateComputerChoice() {
    var choices = [
        "rock",
        "paper",
        "scissors"
    ]
    var randNum = Math.floor(Math.random() * 3)
    var choice = choices[randNum]
    return choice
}

function updateImgs(userChoice, compChoice) {
    var userimagepath = `./images/${userChoice}.png`
    var compimagepath = `./images/${compChoice}.png`

    document.querySelector(".player-image").src = userimagepath
    document.querySelector(".computer-image").src = compimagepath
}

function getresult(userChoice, compChoice) {
    if (userChoice == compChoice) {
        return "DRAW :/ :| -_-"
    } else {
        if (userChoice == "rock") {
            if (compChoice == "scissors") {
                return "U WIN :) ^o^"
            } else {
                return "U LOSE HAHAHAHAHAAHAHAHAA :("
            }
        } else if (userChoice == "paper") {
            if (compChoice == "rock") {
                return "U WIN :) ^o^"
            } else {
                return "U LOSE HAHAHAHAHAAHAHAHAA :("
            }
        } else if (userChoice == "scissors"){
            if (compChoice == "paper") {
                return "U WIN :) ^o^"
            } else {
                return "U LOSE HAHAHAHAHAAHAHAHAA :("
            }
        }
    }
}
