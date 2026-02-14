const p = document.createElement("p");

console.log(p);

p.textContent = "Hello this is paragraph";

const body = document.querySelector("body");

body.appendChild(p);

// შექმენით პარაგრაფი და ასევე h1, მიეცით მათ რაიმე ტექსტი და
//  დაამატეთ ისინი როგორც body-ის შვილები

// ---------------------

const purpleP = document.createElement("p");

purpleP.textContent = "This should be purple";

const main = document.querySelector(".main");

main.appendChild(purpleP);

// main.remove()

purpleP.classList.add("purple");
purpleP.classList.add("centered");

console.log(purpleP.classList);

// შექმენით ახალი ფოტო ელემენტი, სახელად catPicture.
//  css-ში შემქენით მისთვის შესაბამისი კლასი, რომელითაც
// ამ ფოტოს დაამგვალებთ მაქსიმალურად და ბორდერი ექნება
// 5px solid black

const secondDiv = document.createElement("div");

const buttonLeft = "Hello";

secondDiv.innerHTML = `<div class="second-div">
      <div class="left">
        <button>${buttonLeft}</button>
      </div>
      <div class="right">
        <button>Button right</button>
      </div>
    </div>`;

console.log(secondDiv);
document.body.appendChild(secondDiv);

const person1 = {
  name: "Tornike",
  lastName: "Tandashvili",
  age: 20,
};

const name = document.querySelector(".name");

name.textContent = `Name: ${person1.name}`;
