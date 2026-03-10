
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {

const number = document.querySelector("#inputNumber").value;
const shapeInput = document.querySelector("#shapeInput").value;
const shapeColor = document.querySelector("#shapeColor").value;

const canvas = document.querySelector("#canvas");

const shapes = ["circle","square","triangle"];

canvas.innerHTML = "";

for (let i = 0; i < number; i++) {

const shape = document.createElement("div");

let shapeType = shapeInput;

if(shapeInput === "random"){
shapeType = shapes[Math.floor(Math.random()*shapes.length)];
}

shape.classList.add(shapeType);

if(shapeType === "triangle"){
shape.style.borderBottomColor = shapeColor;
}else{
shape.style.backgroundColor = shapeColor;
}

canvas.appendChild(shape);

}

});
