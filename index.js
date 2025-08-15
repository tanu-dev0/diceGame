let randomNumber1=(Math.floor(Math.random()*6))+1;
console.log(randomNumber1);
let diceImage1="./images/dice"+randomNumber1+".png";
document.querySelector(".img1").setAttribute("src", diceImage1);


let randomNumber2=(Math.floor(Math.random()*6))+1;
console.log(randomNumber2);
let diceImage2="./images/dice"+randomNumber2+".png";
document.querySelector(".img2").setAttribute("src", diceImage2);

let heading = document.querySelector("h1");

// Compare dice values and update the heading text
if (randomNumber1 > randomNumber2) {
    heading.textContent = "Player 1 Wins! 🎉";
} else if (randomNumber2 > randomNumber1) {
    heading.textContent = "Player 2 Wins! 🎉";
} else {
    heading.textContent = "Draw! 🤝";
}