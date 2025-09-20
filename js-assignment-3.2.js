let lowerCont = document.getElementById("lowerCont");

let colorArr = ["orange", "green", "blue", "purple", "yellow", "red", "voilet", "pink", "black", "grey", "lightblue"];

function changeColor() {

    let randomIndex = Math.ceil(Math.random() * colorArr.length) - 1;
    lowerCont.style.background = colorArr[randomIndex];

}